using Microsoft.AspNetCore.Mvc;
using web_dotnet.DTOs;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _service;

    public AuthController(IAuthService service)
    {
        _service = service;
    }

    [HttpPost("register")]
    public IActionResult Register([FromBody] RegisterRequest request)
    {
        var result = _service.Register(request);

        return result.Status switch
        {
            StatusCodes.Status204NoContent =>
                StatusCode(StatusCodes.Status204NoContent),

            StatusCodes.Status409Conflict => Conflict(result.Error),
    
            StatusCodes.Status400BadRequest => BadRequest(result.Error),

            _ => StatusCode(StatusCodes.Status500InternalServerError)
        };
    }
}
