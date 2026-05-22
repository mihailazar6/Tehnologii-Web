using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.Authorization;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Api.Controllers;

[ApiController]
[Route("api/[controller]/[action]")]
public class FeedbackController(ILogger<FeedbackController> logger, IUserService userService, IFeedbackService feedbackService)
    : AuthorizedController(logger, userService)
{
    [AllowAnonymous]
    [HttpPost]
    public async Task<ActionResult<RequestResponse>> Add([FromBody] FeedbackAddRecord feedback)
    {
        var currentUser = await GetCurrentUser();
        return FromServiceResponse(await feedbackService.Add(feedback, currentUser.Result));
    }

    [Authorize]
    [HttpGet]
    public async Task<ActionResult<RequestResponse<PagedResponse<FeedbackRecord>>>> GetPage([FromQuery] PaginationSearchQueryParams pagination)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await feedbackService.GetPage(pagination, currentUser.Result))
            : ErrorMessageResult<PagedResponse<FeedbackRecord>>(currentUser.Error);
    }
}
