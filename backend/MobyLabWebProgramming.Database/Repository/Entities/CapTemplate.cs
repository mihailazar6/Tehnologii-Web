using MobyLabWebProgramming.Infrastructure.BaseObjects;

namespace MobyLabWebProgramming.Database.Repository.Entities;

public class CapTemplate : BaseEntity
{
    public string Name { get; set; } = null!;
    public string Description { get; set; } = null!;
    public string ImagePath { get; set; } = null!;
    public decimal BasePrice { get; set; }

    public ICollection<CustomCap> CustomCaps { get; set; } = null!;
}
