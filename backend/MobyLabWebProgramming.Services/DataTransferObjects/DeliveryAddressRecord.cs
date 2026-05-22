namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class DeliveryAddressRecord
{
    public Guid Id { get; set; }
    public string FullName { get; set; } = null!;
    public string Phone { get; set; } = null!;
    public string Country { get; set; } = null!;
    public string City { get; set; } = null!;
    public string Street { get; set; } = null!;
    public string ZipCode { get; set; } = null!;
}
