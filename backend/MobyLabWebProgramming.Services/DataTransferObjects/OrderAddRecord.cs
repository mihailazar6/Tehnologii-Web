namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class OrderAddRecord
{
    public DeliveryAddressAddRecord DeliveryAddress { get; set; } = null!;
    public List<OrderItemAddRecord> Items { get; set; } = null!;
}
