using System.Net;
using Microsoft.EntityFrameworkCore;
using MobyLabWebProgramming.Database.Repository;
using MobyLabWebProgramming.Database.Repository.Entities;
using MobyLabWebProgramming.Database.Repository.Enums;
using MobyLabWebProgramming.Infrastructure.Errors;
using MobyLabWebProgramming.Infrastructure.Repositories.Interfaces;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.Constants;
using MobyLabWebProgramming.Services.DataTransferObjects;
using MobyLabWebProgramming.Services.Specifications;

namespace MobyLabWebProgramming.Services.Implementations;

public class OrderService(IRepository<WebAppDatabaseContext> repository, IMailService mailService) : IOrderService
{
    public async Task<ServiceResponse<OrderRecord>> GetById(Guid id, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        var result = await repository.GetAsync(new OrderProjectionSpec(id), cancellationToken);

        if (result == null)
        {
            return ServiceResponse.FromError<OrderRecord>(new(HttpStatusCode.NotFound, "Order not found!", ErrorCodes.EntityNotFound));
        }

        if (requestingUser.Role != UserRoleEnum.Admin && result.User.Id != requestingUser.Id)
        {
            return ServiceResponse.FromError<OrderRecord>(new(HttpStatusCode.Forbidden, "You cannot view this order!", ErrorCodes.CannotUpdate));
        }

        return ServiceResponse.ForSuccess(result);
    }

    public async Task<ServiceResponse<PagedResponse<OrderRecord>>> GetMine(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default) =>
        ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new OrderProjectionSpec(pagination.Search, requestingUser.Id), cancellationToken));

    public async Task<ServiceResponse<PagedResponse<OrderRecord>>> GetAll(PaginationSearchQueryParams pagination, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError<PagedResponse<OrderRecord>>(new(HttpStatusCode.Forbidden, "Only admins can list all orders!", ErrorCodes.CannotUpdate));
        }

        return ServiceResponse.ForSuccess(await repository.PageAsync(pagination, new OrderProjectionSpec(pagination.Search), cancellationToken));
    }

    public async Task<ServiceResponse> Add(OrderAddRecord order, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        var validation = ValidateItems(order.Items);
        if (validation != null)
        {
            return ServiceResponse.FromError(validation);
        }

        var (items, total, buildError) = await BuildOrderItems(order.Items, requestingUser, cancellationToken);
        if (buildError != null)
        {
            return ServiceResponse.FromError(buildError);
        }

        var entity = new Order
        {
            Status = OrderStatusEnum.Pending,
            Total = total,
            UserId = requestingUser.Id,
            DeliveryAddress = new DeliveryAddress
            {
                FullName = order.DeliveryAddress.FullName,
                Phone = order.DeliveryAddress.Phone,
                Country = order.DeliveryAddress.Country,
                City = order.DeliveryAddress.City,
                Street = order.DeliveryAddress.Street,
                ZipCode = order.DeliveryAddress.ZipCode
            },
            Items = items
        };

        await repository.AddAsync(entity, cancellationToken);

        await mailService.SendMail(requestingUser.Email, "Order confirmation", MailTemplates.OrderConfirmationTemplate(requestingUser.Name, entity.Id, total), true, "GraduateWithStyle", cancellationToken);

        return ServiceResponse.ForSuccess();
    }

    private static ErrorMessage? ValidateItems(List<OrderItemAddRecord>? items)
    {
        if (items == null || items.Count == 0)
        {
            return new(HttpStatusCode.BadRequest, "Order must contain at least one item!", ErrorCodes.InvalidOrder);
        }

        if (items.Any(i => i.Quantity <= 0))
        {
            return new(HttpStatusCode.BadRequest, "Item quantity must be positive!", ErrorCodes.InvalidOrder);
        }

        if (items.Any(i => (i.PreDesignedCapId == null) == (i.CustomCapId == null)))
        {
            return new(HttpStatusCode.BadRequest, "Each item must reference exactly one cap (pre-designed or custom)!", ErrorCodes.InvalidCapSelection);
        }

        return null;
    }

    private async Task<(List<OrderItem> Items, decimal Total, ErrorMessage? Error)> BuildOrderItems(
        List<OrderItemAddRecord> input, UserRecord requestingUser, CancellationToken cancellationToken)
    {
        var preDesignedCapIds = input.Where(i => i.PreDesignedCapId != null).Select(i => i.PreDesignedCapId!.Value).Distinct().ToList();
        var customCapIds = input.Where(i => i.CustomCapId != null).Select(i => i.CustomCapId!.Value).Distinct().ToList();

        var preDesignedCaps = preDesignedCapIds.Count > 0
            ? await repository.DbContext.Set<PreDesignedCap>().Where(c => preDesignedCapIds.Contains(c.Id)).ToDictionaryAsync(c => c.Id, cancellationToken)
            : new Dictionary<Guid, PreDesignedCap>();

        var customCaps = customCapIds.Count > 0
            ? await repository.DbContext.Set<CustomCap>().Include(c => c.CapTemplate).Where(c => customCapIds.Contains(c.Id)).ToDictionaryAsync(c => c.Id, cancellationToken)
            : new Dictionary<Guid, CustomCap>();

        var items = new List<OrderItem>();
        decimal total = 0;

        foreach (var item in input)
        {
            decimal unitPrice;

            if (item.PreDesignedCapId != null)
            {
                if (!preDesignedCaps.TryGetValue(item.PreDesignedCapId.Value, out var preDesigned))
                {
                    return (items, 0, new(HttpStatusCode.NotFound, "Pre-designed cap not found!", ErrorCodes.EntityNotFound));
                }
                unitPrice = preDesigned.Price;
            }
            else
            {
                if (!customCaps.TryGetValue(item.CustomCapId!.Value, out var customCap))
                {
                    return (items, 0, new(HttpStatusCode.NotFound, "Custom cap not found!", ErrorCodes.EntityNotFound));
                }
                if (customCap.OwnerId != requestingUser.Id)
                {
                    return (items, 0, new(HttpStatusCode.Forbidden, "You can only order your own custom caps!", ErrorCodes.InvalidCapSelection));
                }
                unitPrice = customCap.CapTemplate?.BasePrice ?? 0;
            }

            items.Add(new OrderItem
            {
                Quantity = item.Quantity,
                UnitPrice = unitPrice,
                PreDesignedCapId = item.PreDesignedCapId,
                CustomCapId = item.CustomCapId
            });

            total += unitPrice * item.Quantity;
        }

        return (items, total, null);
    }

    public async Task<ServiceResponse> UpdateStatus(OrderStatusUpdateRecord update, UserRecord requestingUser, CancellationToken cancellationToken = default)
    {
        if (requestingUser.Role != UserRoleEnum.Admin)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.Forbidden, "Only admins can change order status!", ErrorCodes.CannotUpdate));
        }

        var entity = await repository.GetAsync(new OrderSpec(update.Id), cancellationToken);

        if (entity == null)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.NotFound, "Order not found!", ErrorCodes.EntityNotFound));
        }

        if (entity.Status is OrderStatusEnum.Delivered or OrderStatusEnum.Cancelled)
        {
            return ServiceResponse.FromError(new(HttpStatusCode.BadRequest, "This order is finalized and cannot be modified!", ErrorCodes.CannotModifyOrder));
        }

        entity.Status = update.Status;
        await repository.UpdateAsync(entity, cancellationToken);

        return ServiceResponse.ForSuccess();
    }
}
