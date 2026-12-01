using Microsoft.AspNetCore.Mvc;
using web_dotnet.DTOs;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;

    public AuthController(IAuthService auth)
    {
        _auth = auth;
    }

    [HttpPost("register")]
    public IActionResult Register([FromBody] RegisterRequest request)
    {
        var result = _auth.Register(request);

        return result.Status switch
        {
            OpStatus.Ok     => StatusCode(StatusCodes.Status204NoContent),
            OpStatus.Forbid => StatusCode(StatusCodes.Status403Forbidden),
            _               => StatusCode(StatusCodes.Status500InternalServerError)
        };
    }
}
