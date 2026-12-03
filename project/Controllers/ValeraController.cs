using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using web_dotnet.Authorization;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[Route("api/Valera")]
[Authorize(Policy = AppPolicies.CanAllActionsWithValeras)]
public class ValeraController([FromKeyedServices("valeraServiceUser")] IValeraService service) : BaseValeraController(service)
{
    [HttpPost()]
    public ActionResult<int> Create([FromBody] CreateRequest valera)
    {
        var result = _service.Create(valera);

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
