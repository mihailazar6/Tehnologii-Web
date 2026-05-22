using Ardalis.Specification;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class FeedbackProjectionSpec : Specification<Feedback, FeedbackRecord>
{
    public FeedbackProjectionSpec(bool orderByCreatedAt = false) =>
        Query.OrderByDescending(x => x.CreatedAt, orderByCreatedAt)
            .Select(e => new()
            {
                Id = e.Id,
                Category = e.Category,
                Rating = e.Rating,
                IsAnonymous = e.IsAnonymous,
                Comments = e.Comments,
                User = (e.IsAnonymous || e.User == null) ? null : new()
                {
                    Id = e.User.Id,
                    Name = e.User.Name,
                    Email = e.User.Email,
                    Role = e.User.Role
                },
                CreatedAt = e.CreatedAt
            });

    public FeedbackProjectionSpec(Guid id) : this() => Query.Where(e => e.Id == id);

    public FeedbackProjectionSpec(string? search) : this(true)
    {
        search = !string.IsNullOrWhiteSpace(search) ? search.Trim() : null;

        if (search == null)
        {
            return;
        }

        var searchExpr = $"%{search.Replace(" ", "%")}%";

        Query.Where(e => EF.Functions.ILike(e.Comments, searchExpr));
    }
}
