using Microsoft.AspNetCore.Mvc;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[ApiController]
public abstract class BaseValeraController(IValeraService service) : ControllerBase
{
    readonly protected IValeraService _service = service;

    protected StatusCodeResult GetStatusAct(OpResult<int> result)
    {
        return result.Status switch
        {
            OpStatus.Ok => NoContent(),
            OpStatus.Forbid => StatusCode(403),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
