using MobyLabWebProgramming.Infrastructure.DataTransferObjects;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Abstractions;

public interface IPreDesignedCapService
{
    public Task<ServiceResponse<PreDesignedCapRecord>> GetById(Guid id, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<PagedResponse<PreDesignedCapRecord>>> GetPage(PaginationSearchQueryParams pagination, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Add(PreDesignedCapAddRecord cap, UserRecord? requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Update(PreDesignedCapUpdateRecord cap, UserRecord? requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Delete(Guid id, UserRecord? requestingUser, CancellationToken cancellationToken = default);
}
