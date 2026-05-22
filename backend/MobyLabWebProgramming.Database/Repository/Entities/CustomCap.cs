using MobyLabWebProgramming.Infrastructure.BaseObjects;

namespace MobyLabWebProgramming.Database.Repository.Entities;

public class CustomCap : BaseEntity
{
    public string Name { get; set; } = null!;
    public string UploadedImagePath { get; set; } = null!;
    public string? Notes { get; set; }

    public Guid OwnerId { get; set; }
    public User Owner { get; set; } = null!;

    public Guid CapTemplateId { get; set; }
    public CapTemplate CapTemplate { get; set; } = null!;

    public ICollection<OrderItem> OrderItems { get; set; } = null!;
}
