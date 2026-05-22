using MobyLabWebProgramming.Database.Repository.Enums;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class OrderRecord
{
    public Guid Id { get; set; }
    public OrderStatusEnum Status { get; set; }
    public decimal Total { get; set; }
    public UserRecord User { get; set; } = null!;
    public DeliveryAddressRecord DeliveryAddress { get; set; } = null!;
    public List<OrderItemRecord> Items { get; set; } = null!;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
