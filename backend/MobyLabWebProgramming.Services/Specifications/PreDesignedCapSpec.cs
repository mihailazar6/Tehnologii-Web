using Ardalis.Specification;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class PreDesignedCapSpec : Specification<PreDesignedCap>
{
    public PreDesignedCapSpec(Guid id) => Query.Where(e => e.Id == id);
}
