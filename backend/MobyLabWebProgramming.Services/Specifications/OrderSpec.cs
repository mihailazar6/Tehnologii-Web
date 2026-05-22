using Ardalis.Specification;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Services.Specifications;

public sealed class OrderSpec : Specification<Order>
{
    public OrderSpec(Guid id)
    {
        Query.Where(e => e.Id == id)
            .Include(e => e.Items)
            .Include(e => e.DeliveryAddress);
    }
}
