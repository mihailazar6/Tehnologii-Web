using Microsoft.AspNetCore.Http;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class CustomCapAddRecord
{
    public string Name { get; set; } = null!;
    public string? Notes { get; set; }
    public Guid CapTemplateId { get; set; }
    public IFormFile File { get; set; } = null!;
}
