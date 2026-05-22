namespace MobyLabWebProgramming.Services.DataTransferObjects;

// Exactly one of PreDesignedCapId / CustomCapId must be set.
public class OrderItemAddRecord
{
    public int Quantity { get; set; }
    public Guid? PreDesignedCapId { get; set; }
    public Guid? CustomCapId { get; set; }
}
