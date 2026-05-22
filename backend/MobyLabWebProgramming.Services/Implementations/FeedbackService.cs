using System.Net;
using MobyLabWebProgramming.Database.Repository;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Database.Repository.Enums;
using MobyLabWebProgramming.Infrastructure.Errors;
using MobyLabWebProgramming.Infrastructure.Repositories.Interfaces;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.DataTransferObjects;
using MobyLabWebProgramming.Services.Specifications;

namespace MobyLabWebProgramming.Services.Implementations;

public class FeedbackService(IRepository<WebAppDatabaseContext> repository) : IFeedbackService
{
    public async Task<ServiceResponse<PagedResponse<FeedbackRecord>>> GetPage(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError<PagedResponse<FeedbackRecord>>(new(HttpStatusCode.Forbidden, "Only admins can list feedback!", ErrorCodes.CannotUpdate));
        }

        return ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new FeedbackProjectionSpec(pagination.Search), cancellationToken));
    }

    public async Task<ServiceResponse> Add(FeedbackAddRecord feedback, UserRecord? requestingUser, CancellationToken cancellationToken = default)
    {
        if (feedback.Rating is < 1 or > 5)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "Rating must be between 1 and 5!", ErrorCodes.CannotAdd));
        }

        await repository.AddAsync(new Feedback
        {
            Category = feedback.Category,
            Rating = feedback.Rating,
            IsAnonymous = feedback.IsAnonymous,
            Comments = feedback.Comments,
            UserId = feedback.IsAnonymous ? null : requestingUser?.Id // for anon don;t store url
        }, cancellationToken);

        return ServiceResponse.ForSuccess();
    }
}
