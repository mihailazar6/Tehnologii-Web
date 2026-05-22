using Microsoft.AspNetCore.Http;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class PreDesignedCapUpdateRecord
{
    public Guid Id { get; set; }
    public string? Name { get; set; }
    public string? Description { get; set; }
    public decimal? Price { get; set; }
    public IFormFile? File { get; set; }
}
