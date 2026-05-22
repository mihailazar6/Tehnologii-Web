using System.Net;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Database.Repository.Enums;
using MobyLabWebProgramming.Infrastructure.DataTransferObjects;
using MobyLabWebProgramming.Infrastructure.Errors;
using MobyLabWebProgramming.Infrastructure.Repositories.Interfaces;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.DataTransferObjects;
using MobyLabWebProgramming.Services.Specifications;

namespace MobyLabWebProgramming.Services.Implementations;

public class PreDesignedCapService(IRepository<WebAppDatabaseContext> repository, IFileRepository fileRepository) : IPreDesignedCapService
{
    private const string Directory = "preDesignedCaps";
    private static readonly string[] AllowedExtensions = [".jpg", ".jpeg", ".png"];

    public async Task<ServiceResponse<PreDesignedCapRecord>> GetById(Guid id, CancellationToken cancellationToken = default)
    {
        var result = await repository.GetAsync(new PreDesignedCapProjectionSpec(id), cancellationToken);

        return result != null
            ? ServiceResponse.ForSuccess(result)
            : ServiceResponse.FromError<PreDesignedCapRecord>(new(HttpStatusCode.NotFound, "Pre-designed cap not found!", ErrorCodes.EntityNotFound));
    }

    public async Task<ServiceResponse<PagedResponse<PreDesignedCapRecord>>> GetPage(PaginationSearchQueryParams pagination, CancellationToken cancellationToken = default) =>
        ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new PreDesignedCapProjectionSpec(pagination.Search), cancellationToken));

    public async Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await repository.GetAsync(new PreDesignedCapSpec(id), cancellationToken);

        if (entity == null || string.IsNullOrEmpty(entity.ImagePath))
        {
            return ServiceResponse.FromError<FileRecord>(new(HttpStatusCode.NotFound, "Pre-designed cap image not found!", ErrorCodes.EntityNotFound));
        }

        return fileRepository.GetFile(entity.ImagePath);
    }

    public async Task<ServiceResponse> Add(PreDesignedCapAddRecord cap, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser == null || requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can add pre-designed caps!", ErrorCodes.CannotAdd));
        }

        var extension = Path.GetExtension(cap.File.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(extension))
        {
            return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Only JPEG or PNG files are allowed!", ErrorCodes.InvalidFileFormat));
        }

        var savedFile = fileRepository.SaveFile(cap.File, Directory);
        if (savedFile.Result == null)
        {
            return savedFile.ToResponse();
        }

        await repository.AddAsync(new PreDesignedCap
        {
            Name = cap.Name,
            Description = cap.Description,
            ImagePath = Path.Join(Directory, savedFile.Result),
            Price = cap.Price
        }, cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    public async Task<ServiceResponse> Update(PreDesignedCapUpdateRecord cap, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser == null || requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can update pre-designed caps!", ErrorCodes.CannotUpdate));
        }

        var entity = await repository.GetAsync(new PreDesignedCapSpec(cap.Id), cancellationToken);

        if (entity == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Pre-designed cap not found!", ErrorCodes.EntityNotFound));
        }

        entity.Name = cap.Name ?? entity.Name;
        entity.Description = cap.Description ?? entity.Description;
        entity.Price = cap.Price ?? entity.Price;

        if (cap.File != null)
        {
            var extension = Path.GetExtension(cap.File.FileName).ToLowerInvariant();
            if (!AllowedExtensions.Contains(extension))
            {
                return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Only JPEG or PNG files are allowed!", ErrorCodes.InvalidFileFormat));
            }

            var savedFile = fileRepository.SaveFile(cap.File, Directory);
            if (savedFile.Result == null)
            {
                return savedFile.ToResponse();
            }

            if (!string.IsNullOrEmpty(entity.ImagePath))
            {
                fileRepository.DeleteFile(entity.ImagePath);
            }

            entity.ImagePath = Path.Join(Directory, savedFile.Result);
        }

        await repository.UpdateAsync(entity, cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    public async Task<ServiceResponse> Delete(Guid id, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser == null || requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can delete pre-designed caps!", ErrorCodes.CannotDelete));
        }

        var entity = await repository.GetAsync(new PreDesignedCapSpec(id), cancellationToken);
        if (entity == null)
        {
            return ServiceResponse.ForSuccess();
        }

        await repository.DbContext.Set<OrderItem>()
            .Where(o => o.PreDesignedCapId == id)
            .ExecuteDeleteAsync(cancellationToken);

        if (!string.IsNullOrEmpty(entity.ImagePath))
        {
            fileRepository.DeleteFile(entity.ImagePath);
        }

        await repository.DeleteAsync<PreDesignedCap>(id, cancellationToken);

        return ServiceResponse.ForSuccess();
    }
}
