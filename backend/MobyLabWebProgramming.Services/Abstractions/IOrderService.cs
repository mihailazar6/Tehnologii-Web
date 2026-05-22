using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Abstractions;

public interface IOrderService
{
    public Task<ServiceResponse<OrderRecord>> GetById(Guid id, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<PagedResponse<OrderRecord>>> GetMine(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<PagedResponse<OrderRecord>>> GetAll(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Add(OrderAddRecord order, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> UpdateStatus(OrderStatusUpdateRecord update, UserRecord requestingUser, CancellationToken cancellationToken = default);
}
