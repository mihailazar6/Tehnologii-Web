using MobyLabWebProgramming.Infrastructure.DataTransferObjects;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Abstractions;

public interface ICustomCapService
{
    public Task<ServiceResponse<CustomCapRecord>> GetById(Guid id, UserRecord? requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<PagedResponse<CustomCapRecord>>> GetMine(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Add(CustomCapAddRecord cap, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Update(CustomCapUpdateRecord cap, UserRecord requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Delete(Guid id, UserRecord requestingUser, CancellationToken cancellationToken = default);
}
