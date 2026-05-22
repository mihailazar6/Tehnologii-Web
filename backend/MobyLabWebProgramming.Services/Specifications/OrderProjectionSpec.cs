using Ardalis.Specification;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class OrderProjectionSpec : Specification<Order, OrderRecord>
{
    public OrderProjectionSpec(bool orderByCreatedAt = false) =>
        Query.OrderByDescending(x => x.CreatedAt, orderByCreatedAt)
            .Select(e => new()
            {
                Id = e.Id,
                Status = e.Status,
                Total = e.Total,
                User = new()
                {
                    Id = e.User.Id,
                    Name = e.User.Name,
                    Email = e.User.Email,
                    Role = e.User.Role
                },
                DeliveryAddress = new()
                {
                    Id = e.DeliveryAddress.Id,
                    FullName = e.DeliveryAddress.FullName,
                    Phone = e.DeliveryAddress.Phone,
                    Country = e.DeliveryAddress.Country,
                    City = e.DeliveryAddress.City,
                    Street = e.DeliveryAddress.Street,
                    ZipCode = e.DeliveryAddress.ZipCode
                },
                Items = e.Items.Select(i => new OrderItemRecord
                {
                    Id = i.Id,
                    Quantity = i.Quantity,
                    UnitPrice = i.UnitPrice,
                    PreDesignedCap = i.PreDesignedCap == null ? null : new()
                    {
                        Id = i.PreDesignedCap.Id,
                        Name = i.PreDesignedCap.Name,
                        Description = i.PreDesignedCap.Description,
                        ImagePath = i.PreDesignedCap.ImagePath,
                        Price = i.PreDesignedCap.Price,
                        CreatedAt = i.PreDesignedCap.CreatedAt,
                        UpdatedAt = i.PreDesignedCap.UpdatedAt
                    },
                    CustomCap = i.CustomCap == null ? null : new()
                    {
                        Id = i.CustomCap.Id,
                        Name = i.CustomCap.Name,
                        UploadedImagePath = i.CustomCap.UploadedImagePath,
                        Notes = i.CustomCap.Notes,
                        Owner = new()
                        {
                            Id = i.CustomCap.Owner.Id,
                            Name = i.CustomCap.Owner.Name,
                            Email = i.CustomCap.Owner.Email,
                            Role = i.CustomCap.Owner.Role
                        },
                        CapTemplate = new()
                        {
                            Id = i.CustomCap.CapTemplate.Id,
                            Name = i.CustomCap.CapTemplate.Name,
                            Description = i.CustomCap.CapTemplate.Description,
                            ImagePath = i.CustomCap.CapTemplate.ImagePath,
                            BasePrice = i.CustomCap.CapTemplate.BasePrice,
                            CreatedAt = i.CustomCap.CapTemplate.CreatedAt,
                            UpdatedAt = i.CustomCap.CapTemplate.UpdatedAt
                        },
                        CreatedAt = i.CustomCap.CreatedAt,
                        UpdatedAt = i.CustomCap.UpdatedAt
                    }
                }).ToList(),
                CreatedAt = e.CreatedAt,
                UpdatedAt = e.UpdatedAt
            });

    public OrderProjectionSpec(Guid id) : this() => Query.Where(e => e.Id == id);

    public OrderProjectionSpec(string? search, Guid? userId = null) : this(true)
    {
        if (userId != null)
        {
            Query.Where(e => e.UserId == userId);
        }

        search = !string.IsNullOrWhiteSpace(search) ? search.Trim() : null;

        if (search == null)
        {
            return;
        }

        var searchExpr = $"%{search.Replace(" ", "%")}%";

        Query.Where(e => EF.Functions.ILike(e.User.Email, searchExpr) ||
                         EF.Functions.ILike(e.User.Name, searchExpr));
    }
}
