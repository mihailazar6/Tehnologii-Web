using Ardalis.Specification;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class CustomCapSpec : Specification<CustomCap>
{
    public CustomCapSpec(Guid id) => Query.Where(e => e.Id == id);
}
