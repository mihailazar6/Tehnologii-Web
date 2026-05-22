using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MobyLabWebProgramming.Infrastructure.Authorization;
using MobyLabWebProgramming.Infrastructure.Handlers;
using MobyLabWebProgramming.Infrastructure.Responses;
using MobyLabWebProgramming.Services.Abstractions;
using MobyLabWebProgramming.Services.DataTransferObjects;

namespace MobyLabWebProgramming.Api.Controllers;

/// <summary>
/// This is a controller to respond to authentication requests.
/// Inject the required services through the constructor.
/// </summary>
[ApiController] // This attribute specifies for the framework to add functionality to the controller such as binding multipart/form-data.
[Route("api/[controller]/[action]")] // The Route attribute prefixes the routes/url paths with template provides as a string, the keywords between [] are used to automatically take the controller and method name.
public class AuthorizationController(ILogger<AuthorizationController> logger, IUserService userService) : BaseResponseController(logger) // The controller must inherit ControllerBase or its derivations, in this case BaseResponseController.
{
    /// <summary>
    /// This method will respond to login requests.
    /// </summary>
    [HttpPost]
    [AllowAnonymous]
    public async Task<ActionResult<RequestResponse<LoginResponseRecord>>> Login([FromBody] LoginRecord login) // descrealized from body
    {
        return FromServiceResponse(await userService.Login(login with { Password = PasswordUtils.HashPassword(login.Password)}));
    }

    [HttpPost]
    [AllowAnonymous]
    public async Task<ActionResult<RequestResponse>> Register([FromBody] RegisterRecord register) =>
        FromServiceResponse(await userService.Register(register with { Password = PasswordUtils.HashPassword(register.Password) }));
}
