using Ardalis.Specification;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class CapTemplateSpec : Specification<CapTemplate>
{
    public CapTemplateSpec(Guid id) => Query.Where(e => e.Id == id);
}
