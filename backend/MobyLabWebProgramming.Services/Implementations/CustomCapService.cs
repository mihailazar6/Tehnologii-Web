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

public class CustomCapService(IRepository<WebAppDatabaseContext> repository, IFileRepository fileRepository) : ICustomCapService
{
    private const string CustomCapDirectory = "customCaps";
    private static readonly string[] AllowedExtensions = [".jpg", ".jpeg", ".jpe", ".jfif"];
    private static readonly string[] AllowedContentTypes = ["image/jpeg", "image/jpg", "image/pjpeg"];

    public async Task<ServiceResponse<CustomCapRecord>> GetById(Guid id, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        var result = await repository.GetAsync(new CustomCapProjectionSpec(id), cancellationToken);

        if (result == null)
        {
            return ServiceResponse.FromError<CustomCapRecord>(new(HttpStatusCode.NotFound, "Custom cap not found!", ErrorCodes.EntityNotFound));
        }

        if (requestingUser == null || (requestingUser.Role != UserRoleEnum.Admin && requestingUser.Id != result.Owner.Id))
        {
            return ServiceResponse.FromError<CustomCapRecord>(new(HttpStatusCode.Forbidden, "You cannot view this custom cap!", ErrorCodes.CannotAdd));
        }

        return ServiceResponse.ForSuccess(result);
    }

    public async Task<ServiceResponse<PagedResponse<CustomCapRecord>>> GetMine(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default) =>
        ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new CustomCapProjectionSpec(pagination.Search, requestingUser.Id), cancellationToken));

    public async Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await repository.GetAsync(new CustomCapSpec(id), cancellationToken);

        if (entity == null || string.IsNullOrEmpty(entity.UploadedImagePath))
        {
            return ServiceResponse.FromError<FileRecord>(new(HttpStatusCode.NotFound, "Custom cap image not found!", ErrorCodes.EntityNotFound));
        }

        return fileRepository.GetFile(entity.UploadedImagePath);
    }

    public async Task<ServiceResponse> Add(CustomCapAddRecord cap, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        var extension = Path.GetExtension(cap.File.FileName).ToLowerInvariant();
        var contentType = cap.File.ContentType?.ToLowerInvariant() ?? string.Empty;

        if (!AllowedExtensions.Contains(extension) && !AllowedContentTypes.Contains(contentType))
        {
            return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Only JPEG files are allowed!", ErrorCodes.InvalidFileFormat));
        }

        var template = await repository.GetAsync(new CapTemplateSpec(cap.CapTemplateId), cancellationToken);

        if (template == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Cap template not found!", ErrorCodes.EntityNotFound));
        }

        var savedFile = fileRepository.SaveFile(cap.File, Path.Join(requestingUser.Id.ToString(), CustomCapDirectory));

        if (savedFile.Result == null)
        {
            return savedFile.ToResponse();
        }

        await repository.AddAsync(new CustomCap
        {
            Name = cap.Name,
            Notes = cap.Notes,
            UploadedImagePath = Path.Join(requestingUser.Id.ToString(), CustomCapDirectory, savedFile.Result),
            OwnerId = requestingUser.Id,
            CapTemplateId = cap.CapTemplateId
        }, cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    public async Task<ServiceResponse> Update(CustomCapUpdateRecord cap, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        var entity = await repository.GetAsync(new CustomCapSpec(cap.Id), cancellationToken);

        if (entity == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Custom cap not found!", ErrorCodes.EntityNotFound));
        }

        if (requestingUser.Role != UserRoleEnum.Admin && requestingUser.Id != entity.OwnerId)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "You can only update your own custom caps!", ErrorCodes.CannotUpdate));
        }

        entity.Name = cap.Name ?? entity.Name;
        entity.Notes = cap.Notes ?? entity.Notes;

        await repository.UpdateAsync(entity, cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    public async Task<ServiceResponse> Delete(Guid id, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        var entity = await repository.GetAsync(new CustomCapSpec(id), cancellationToken);

        if (entity == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Custom cap not found!", ErrorCodes.EntityNotFound));
        }

        if (requestingUser.Role != UserRoleEnum.Admin && requestingUser.Id != entity.OwnerId)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "You can only delete your own custom caps!", ErrorCodes.CannotDelete));
        }

        await repository.DbContext.Set<OrderItem>()
            .Where(o => o.CustomCapId == id)
            .ExecuteDeleteAsync(cancellationToken);

        fileRepository.DeleteFile(entity.UploadedImagePath); 

        await repository.DeleteAsync<CustomCap>(id, cancellationToken);

        return ServiceResponse.ForSuccess();
    }
}
