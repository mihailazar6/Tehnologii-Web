namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class OrderItemRecord
{
    public Guid Id { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public PreDesignedCapRecord? PreDesignedCap { get; set; }
    public CustomCapRecord? CustomCap { get; set; }
}
