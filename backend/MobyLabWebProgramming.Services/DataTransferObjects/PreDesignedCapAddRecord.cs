using Microsoft.AspNetCore.Http;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class PreDesignedCapAddRecord
{
    public string Name { get; set; } = null!;
    public string Description { get; set; } = null!;
    public decimal Price { get; set; }
    public IFormFile File { get; set; } = null!;
}
