using MobyLabWebProgramming.Database.Repository.Enums;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class FeedbackRecord
{
    public Guid Id { get; set; }
    public FeedbackCategoryEnum Category { get; set; }
    public int Rating { get; set; }
    public bool IsAnonymous { get; set; }
    public string Comments { get; set; } = null!;
    public UserRecord? User { get; set; }
    public DateTime CreatedAt { get; set; }
}
