using Ardalis.Specification;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class PreDesignedCapProjectionSpec : Specification<PreDesignedCap, PreDesignedCapRecord>
{
    public PreDesignedCapProjectionSpec(bool orderByCreatedAt = false) =>
        Query.OrderByDescending(x => x.CreatedAt, orderByCreatedAt)
            .Select(e => new()
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                ImagePath = e.ImagePath,
                Price = e.Price,
                CreatedAt = e.CreatedAt,
                UpdatedAt = e.UpdatedAt
            });

    public PreDesignedCapProjectionSpec(Guid id) : this() => Query.Where(e => e.Id == id);

    public PreDesignedCapProjectionSpec(string? search) : this(true)
    {
        search = !string.IsNullOrWhiteSpace(search) ? search.Trim() : null;

        if (search == null)
        {
            return;
        }

        var searchExpr = $"%{search.Replace(" ", "%")}%";

        Query.Where(e => EF.Functions.ILike(e.Name, searchExpr) ||
                         EF.Functions.ILike(e.Description, searchExpr));
    }
}
