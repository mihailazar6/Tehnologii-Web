using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Abstractions;

public interface IFeedbackService
{
    public Task<ServiceResponse<PagedResponse<FeedbackRecord>>> GetPage(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Add(FeedbackAddRecord feedback, UserRecord? requestingUser, CancellationToken cancellationToken = default);
}
