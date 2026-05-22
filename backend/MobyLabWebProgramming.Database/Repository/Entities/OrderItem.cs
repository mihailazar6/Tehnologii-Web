using MobyLabWebProgramming.Infrastructure.BaseObjects;

namespace MobyLabWebProgramming.Database.Repository.Entities;

public class OrderItem : BaseEntity
{
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }

    public Guid OrderId { get; set; }
    public Order Order { get; set; } = null!;

    public Guid? PreDesignedCapId { get; set; }
    public PreDesignedCap? PreDesignedCap { get; set; }

    public Guid? CustomCapId { get; set; }
    public CustomCap? CustomCap { get; set; }
}
