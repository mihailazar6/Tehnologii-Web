using MobyLabWebProgramming.Database.Repository.Enums;
using MobyLabWebProgramming.Infrastructure.BaseObjects;

namespace MobyLabWebProgramming.Database.Repository.Entities;

public class Order : BaseEntity
{
    public OrderStatusEnum Status { get; set; }
    public decimal Total { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public DeliveryAddress DeliveryAddress { get; set; } = null!;
    public ICollection<OrderItem> Items { get; set; } = null!;
}
