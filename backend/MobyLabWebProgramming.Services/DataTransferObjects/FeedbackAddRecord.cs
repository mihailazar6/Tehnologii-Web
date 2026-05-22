using MobyLabWebProgramming.Database.Repository.Enums;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public class FeedbackAddRecord
{
    public FeedbackCategoryEnum Category { get; set; }
    public int Rating { get; set; }
    public bool IsAnonymous { get; set; }
    public string Comments { get; set; } = null!;
}
