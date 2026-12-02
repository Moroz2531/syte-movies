using Microsoft.AspNetCore.Mvc;

[ApiController]
public abstract class BaseValeraController : ControllerBase
{
    readonly protected IValeraService _service;

    protected BaseValeraController(IValeraService service)
        => _service = service;

    [HttpPost("/api/Valera")]
    public ActionResult<int> Create([FromBody] Valera valera)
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
