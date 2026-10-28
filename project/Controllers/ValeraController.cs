using Microsoft.AspNetCore.Mvc;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ValeraController : ControllerBase
{
    private IValeraService _service;

    public ValeraController(IValeraService service) => _service = service;

    [HttpGet("{id:int}")]
    public ActionResult<Valera> GetById(int id)
    {
        var result = _service.GetById(id);

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }

    [HttpGet()]
    public ActionResult<Valera> GetAll()
    {
        var result = _service.GetAll();

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            _ => StatusCode(500)
        };
    }

    [HttpPost()]
    public ActionResult<int> DefaultCreate()
    {
        var result = _service.DefaultCreate();

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }

    [HttpPut()]
    public IActionResult Update([FromBody] UpdateValeraRequest req)
    {
        var result = _service.Update(req);

        return result.Status switch
        {
            OpStatus.Ok => Ok(),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }

    [HttpDelete()]
    public IActionResult Delete(int id)
    {
        var result = _service.Delete(id);

        return result.Status switch
        {
            OpStatus.Ok => Ok(),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
