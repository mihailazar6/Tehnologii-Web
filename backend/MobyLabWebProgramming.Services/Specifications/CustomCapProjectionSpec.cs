using Ardalis.Specification;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class CustomCapProjectionSpec : Specification<CustomCap, CustomCapRecord>
{
    public CustomCapProjectionSpec(bool orderByCreatedAt = false) =>
        Query.OrderByDescending(x => x.CreatedAt, orderByCreatedAt)
            .Select(e => new()
            {
                Id = e.Id,
                Name = e.Name,
                UploadedImagePath = e.UploadedImagePath,
                Notes = e.Notes,
                Owner = new()
                {
                    Id = e.Owner.Id,
                    Name = e.Owner.Name,
                    Email = e.Owner.Email,
                    Role = e.Owner.Role
                },
                CapTemplate = new()
                {
                    Id = e.CapTemplate.Id,
                    Name = e.CapTemplate.Name,
                    Description = e.CapTemplate.Description,
                    ImagePath = e.CapTemplate.ImagePath,
                    BasePrice = e.CapTemplate.BasePrice,
                    CreatedAt = e.CapTemplate.CreatedAt,
                    UpdatedAt = e.CapTemplate.UpdatedAt
                },
                CreatedAt = e.CreatedAt,
                UpdatedAt = e.UpdatedAt
            });

    public CustomCapProjectionSpec(Guid id) : this() => Query.Where(e => e.Id == id);

    public CustomCapProjectionSpec(string? search, Guid? ownerId = null) : this(true)
    {
        if (ownerId != null)
        {
            Query.Where(e => e.OwnerId == ownerId);
        }

        search = !string.IsNullOrWhiteSpace(search) ? search.Trim() : null;

        if (search == null)
        {
            return;
        }

        var searchExpr = $"%{search.Replace(" ", "%")}%";

        Query.Where(e => EF.Functions.ILike(e.Name, searchExpr));
    }
}
