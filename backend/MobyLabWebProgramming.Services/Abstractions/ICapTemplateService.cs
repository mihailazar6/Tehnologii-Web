using MobyLabWebProgramming.Infrastructure.DataTransferObjects;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Abstractions;

public interface ICapTemplateService
{
    public Task<ServiceResponse<CapTemplateRecord>> GetById(Guid id, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<PagedResponse<CapTemplateRecord>>> GetPage(PaginationSearchQueryParams pagination, CancellationToken cancellationToken = default);
    public Task<ServiceResponse<FileRecord>> GetImage(Guid id, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Add(CapTemplateAddRecord template, UserRecord? requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Update(CapTemplateUpdateRecord template, UserRecord? requestingUser, CancellationToken cancellationToken = default);
    public Task<ServiceResponse> Delete(Guid id, UserRecord? requestingUser, CancellationToken cancellationToken = default);
}
