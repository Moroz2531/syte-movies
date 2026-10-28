using Microsoft.AspNetCore.Mvc;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ValeraController : ControllerBase
{
    readonly private IValeraService _service;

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
    public ActionResult<int> Create()
    {
        return Create(new Valera());
    }

    [HttpPost()]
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

    [HttpPut("{id:int}/[action]")]
    public IActionResult Work(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.Work()));
    }

    [HttpPut("{id:int}/[action]")]
    public IActionResult Meditate(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.Meditate()));
    }

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkAndWatchSerial(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.DrinkAndWatchSerial()));
    }

    [HttpPut("{id:int}/[action]")]
    public IActionResult GoBar(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.GoBar()));
    }

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkWithMarginals(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.DrinkWithMarginals()));
    }

    [HttpDelete()]
    public IActionResult SingInMetro(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.SingInMetro()));
    }
    [HttpPut("{id:int}/[action]")]
    public IActionResult Sleep(int id)
    {
        return Update(new UpdateValeraRequest(id, Valera => Valera.Sleep()));
    }

    private StatusCodeResult Update(UpdateValeraRequest action)
    {
        var result = _service.Update(action);

        return result.Status switch
        {
            OpStatus.Ok => Ok(),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
