using MobyLabWebProgramming.Database.Repository.Enums;
using MobyLabWebProgramming.Infrastructure.BaseObjects;

namespace MobyLabWebProgramming.Database.Repository.Entities;

public class Feedback : BaseEntity
{
    public FeedbackCategoryEnum Category { get; set; }
    public int Rating { get; set; }
    public bool IsAnonymous { get; set; }
    public string Comments { get; set; } = null!;

    // Null when the feedback is submitted anonymously or by a guest.
    public Guid? UserId { get; set; }
    public User? User { get; set; }
}
