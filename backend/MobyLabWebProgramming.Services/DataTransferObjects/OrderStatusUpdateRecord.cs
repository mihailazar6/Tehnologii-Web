using MobyLabWebProgramming.Database.Repository.Enums;

namespace MobyLabWebProgramming.Services.DataTransferObjects;

public record OrderStatusUpdateRecord(Guid Id, OrderStatusEnum Status);
