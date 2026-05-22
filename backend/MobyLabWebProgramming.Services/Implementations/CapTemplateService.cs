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

public class CapTemplateService(IRepository<WebAppDatabaseContext> repository, IFileRepository fileRepository) : ICapTemplateService
{
    private const string Directory = "capTemplates";
    private static readonly string[] AllowedExtensions = [".jpg", ".jpeg", ".png"];

    public async Task<ServiceResponse<CapTemplateRecord>> GetById(Guid id, CancellationToken cancellationToken = default)
    {
        var result = await repository.GetAsync(new CapTemplateProjectionSpec(id), cancellationToken);

        return result != null
            ? ServiceResponse.ForSuccess(result)
            : ServiceResponse.FromError<CapTemplateRecord>(new(HttpStatusCode.NotFound, "Cap template not found!", ErrorCodes.EntityNotFound));
    }

    public async Task<ServiceResponse<PagedResponse<CapTemplateRecord>>> GetPage(PaginationSearchQueryParams pagination, CancellationToken cancellationToken = default) =>
        ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new CapTemplateProjectionSpec(pagination.Search), cancellationToken));

    public async Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await repository.GetAsync(new CapTemplateSpec(id), cancellationToken);

        if (entity == null || string.IsNullOrEmpty(entity.ImagePath))
        {
            return ServiceResponse.FromError<FileRecord>(new(HttpStatusCode.NotFound, "Cap template image not found!", ErrorCodes.EntityNotFound));
        }

        return fileRepository.GetFile(entity.ImagePath);
    }

    public async Task<ServiceResponse> Add(CapTemplateAddRecord template, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser == null || requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can add cap templates!", ErrorCodes.CannotAdd));
        }

        var extension = Path.GetExtension(template.File.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(extension))
        {
            return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Only JPEG or PNG files are allowed!", ErrorCodes.InvalidFileFormat));
        }

        var savedFile = fileRepository.SaveFile(template.File, Directory);
        if (savedFile.Result == null)
        {
            return savedFile.ToResponse();
        }

        await repository.AddAsync(new CapTemplate
        {
            Name = template.Name,
            Description = template.Description,
            ImagePath = Path.Join(Directory, savedFile.Result),
            BasePrice = template.BasePrice
        }, cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    public async Task<ServiceResponse> Update(CapTemplateUpdateRecord template, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser == null || requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can update cap templates!", ErrorCodes.CannotUpdate));
        }

        var entity = await repository.GetAsync(new CapTemplateSpec(template.Id), cancellationToken);

        if (entity == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Cap template not found!", ErrorCodes.EntityNotFound));
        }

        entity.Name = template.Name ?? entity.Name;
        entity.Description = template.Description ?? entity.Description;
        entity.BasePrice = template.BasePrice ?? entity.BasePrice;

        if (template.File != null)
        {
            var extension = Path.GetExtension(template.File.FileName).ToLowerInvariant();
            if (!AllowedExtensions.Contains(extension))
            {
                return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Only JPEG or PNG files are allowed!", ErrorCodes.InvalidFileFormat));
            }

            var savedFile = fileRepository.SaveFile(template.File, Directory);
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
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can delete cap templates!", ErrorCodes.CannotDelete));
        }

        var entity = await repository.GetAsync(new CapTemplateSpec(id), cancellationToken);
        if (entity == null)
        {
            return ServiceResponse.ForSuccess();
        }

        var customCaps = await repository.DbContext.Set<CustomCap>()
            .Where(c => c.CapTemplateId == id)
            .Select(c => new { c.Id, c.UploadedImagePath })
            .ToListAsync(cancellationToken);

        if (customCaps.Count > 0)
        {
            var customCapIds = customCaps.Select(c => c.Id).ToList();
            
            await repository.DbContext.Set<OrderItem>()
                .Where(o => o.CustomCapId != null && customCapIds.Contains(o.CustomCapId.Value))
                .ExecuteDeleteAsync(cancellationToken);

            foreach (var c in customCaps)
            {
                if (!string.IsNullOrEmpty(c.UploadedImagePath))
                {
                    fileRepository.DeleteFile(c.UploadedImagePath);
                }
            }

            await repository.DbContext.Set<CustomCap>()
                .Where(c => c.CapTemplateId == id)
                .ExecuteDeleteAsync(cancellationToken);
        }

        if (!string.IsNullOrEmpty(entity.ImagePath))
        {
            fileRepository.DeleteFile(entity.ImagePath);
        }

        await repository.DeleteAsync<CapTemplate>(id, cancellationToken);

        return ServiceResponse.ForSuccess();
    }
}
