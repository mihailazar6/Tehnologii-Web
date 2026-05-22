namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class CustomCapRecord
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string UploadedImagePath { get; set; } = null!;
    public string? Notes { get; set; }
    public UserRecord Owner { get; set; } = null!;
    public CapTemplateRecord CapTemplate { get; set; } = null!;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
