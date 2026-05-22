using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.Authorization;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]/[action]")]
public class OrderController(ILogger<OrderController> logger, IUserService userService, IOrderService orderService)
    : AuthorizedController(logger, userService)
{
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<RequestResponse<OrderRecord>>> GetById([FromRoute] Guid id)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await orderService.GetById(id, currentUser.Result))
            : ErrorMessageResult<OrderRecord>(currentUser.Error);
    }

    [HttpGet]
    public async Task<ActionResult<RequestResponse<PagedResponse<OrderRecord>>>> GetMine([FromQuery] PaginationSearchQueryParams pagination)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await orderService.GetMine(pagination, currentUser.Result))
            : ErrorMessageResult<PagedResponse<OrderRecord>>(currentUser.Error);
    }

    [HttpGet]
    public async Task<ActionResult<RequestResponse<PagedResponse<OrderRecord>>>> GetAll([FromQuery] PaginationSearchQueryParams pagination)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await orderService.GetAll(pagination, currentUser.Result))
            : ErrorMessageResult<PagedResponse<OrderRecord>>(currentUser.Error);
    }

    [HttpPost]
    public async Task<ActionResult<RequestResponse>> Add([FromBody] OrderAddRecord order)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await orderService.Add(order, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }

    [HttpPut]
    public async Task<ActionResult<RequestResponse>> UpdateStatus([FromBody] OrderStatusUpdateRecord update)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await orderService.UpdateStatus(update, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }
}
