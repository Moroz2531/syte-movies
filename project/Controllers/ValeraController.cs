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
    public IActionResult Work(int id) =>
        GetStatus(_service.Work(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult Meditate(int id) =>
        GetStatus(_service.Meditate(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkAndWatchSerial(int id) =>
        GetStatus(_service.DrinkAndWatchSerial(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult GoBar(int id) =>
        GetStatus(_service.GoBar(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkWithMarginals(int id) =>
        GetStatus(_service.DrinkWithMarginals(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult SingInMetro(int id) =>
        GetStatus(_service.SingInMetro(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult Sleep(int id) => 
        GetStatus(_service.Sleep(new UpdateValeraRequest(id)));
    
    [HttpDelete()]
    public IActionResult Delete (int id)
    {
        var result = _service.Delete(id);

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }

    private StatusCodeResult GetStatus(OpResult<int> result)
    {
        return result.Status switch
        {
            OpStatus.Ok => Ok(),
            OpStatus.Forbid => StatusCode(403),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
