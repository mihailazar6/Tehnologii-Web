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
public class CustomCapController(ILogger<CustomCapController> logger, IUserService userService, ICustomCapService customCapService)
    : AuthorizedController(logger, userService)
{
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<RequestResponse<CustomCapRecord>>> GetById([FromRoute] Guid id)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await customCapService.GetById(id, currentUser.Result))
            : ErrorMessageResult<CustomCapRecord>(currentUser.Error);
    }

    [HttpGet]
    public async Task<ActionResult<RequestResponse<PagedResponse<CustomCapRecord>>>> GetMine([FromQuery] PaginationSearchQueryParams pagination)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await customCapService.GetMine(pagination, currentUser.Result))
            : ErrorMessageResult<PagedResponse<CustomCapRecord>>(currentUser.Error);
    }

    [AllowAnonymous]
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> Image([FromRoute] Guid id)
    {
        var response = await customCapService.GetImage(id);
        if (response.Result == null)
        {
            return NotFound();
        }

        var contentType = Path.GetExtension(response.Result.Name).ToLowerInvariant() switch
        {
            ".png" => "image/png",
            _ => "image/jpeg"
        };
        return File(response.Result.Stream, contentType);
    }

    [HttpPost]
    public async Task<ActionResult<RequestResponse>> Add([FromForm] CustomCapAddRecord cap)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await customCapService.Add(cap, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }

    [HttpPut]
    public async Task<ActionResult<RequestResponse>> Update([FromBody] CustomCapUpdateRecord cap)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await customCapService.Update(cap, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult<RequestResponse>> Delete([FromRoute] Guid id)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await customCapService.Delete(id, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }
}
