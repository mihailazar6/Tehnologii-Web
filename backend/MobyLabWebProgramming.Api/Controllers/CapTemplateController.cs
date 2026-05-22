using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MobyLabWebProgramming.Infrastructure.DataTransferObjects;
using MobyLabWebProgramming.Infrastructure.Requests;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.Authorization;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Api.Controllers;

[ApiController]
[Route("api/[controller]/[action]")]
public class CapTemplateController(ILogger<CapTemplateController> logger, IUserService userService, ICapTemplateService capTemplateService)
    : AuthorizedController(logger, userService)
{
    private const long MaxFileSize = 16 * 1024 * 1024;

    [AllowAnonymous]
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<RequestResponse<CapTemplateRecord>>> GetById([FromRoute] Guid id) =>
        FromServiceResponse(await capTemplateService.GetById(id));

    [AllowAnonymous]
    [HttpGet]
    public async Task<ActionResult<RequestResponse<PagedResponse<CapTemplateRecord>>>> GetPage([FromQuery] PaginationSearchQueryParams pagination) =>
        FromServiceResponse(await capTemplateService.GetPage(pagination));

    [AllowAnonymous]
    [HttpGet("{id:guid}")]
    public async Task<IActionResult> Image([FromRoute] Guid id)
    {
        var response = await capTemplateService.GetImage(id);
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

    [Authorize]
    [RequestFormLimits(MultipartBodyLengthLimit = MaxFileSize)]
    [RequestSizeLimit(MaxFileSize)]
    [HttpPost]
    public async Task<ActionResult<RequestResponse>> Add([FromForm] CapTemplateAddRecord template)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await capTemplateService.Add(template, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }

    [Authorize]
    [RequestFormLimits(MultipartBodyLengthLimit = MaxFileSize)]
    [RequestSizeLimit(MaxFileSize)]
    [HttpPut]
    public async Task<ActionResult<RequestResponse>> Update([FromForm] CapTemplateUpdateRecord template)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await capTemplateService.Update(template, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }

    [Authorize]
    [HttpDelete("{id:guid}")]
    public async Task<ActionResult<RequestResponse>> Delete([FromRoute] Guid id)
    {
        var currentUser = await GetCurrentUser();

        return currentUser.Result != null
            ? FromServiceResponse(await capTemplateService.Delete(id, currentUser.Result))
            : ErrorMessageResult(currentUser.Error);
    }
}
