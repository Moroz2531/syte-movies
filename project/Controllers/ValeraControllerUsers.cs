using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using web_dotnet.Authorization;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

namespace web_dotnet.Controllers;

[Route("api/Valera/my")]
public class ValeraControllerUsers(IValeraService service) : BaseValeraController(service)
{
    [HttpGet("{id:int}")]
    public ActionResult<Valera> GetById(int id)
    {
        var result = _service.MyGetById(id);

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
        var result = _service.MyGetAll();

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            _ => StatusCode(500)
        };
    }

    [HttpPut("{id:int}/[action]")]
    public IActionResult Work(int id) =>
        GetStatusAct(_service.MyWork(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult Meditate(int id) =>
        GetStatusAct(_service.MyMeditate(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkAndWatchSerial(int id) =>
        GetStatusAct(_service.MyDrinkAndWatchSerial(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult GoBar(int id) =>
        GetStatusAct(_service.MyGoBar(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult DrinkWithMarginals(int id) =>
        GetStatusAct(_service.MyDrinkWithMarginals(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult SingInMetro(int id) =>
        GetStatusAct(_service.MySingInMetro(new UpdateValeraRequest(id)));

    [HttpPut("{id:int}/[action]")]
    public IActionResult Sleep(int id) => 
        GetStatusAct(_service.MySleep(new UpdateValeraRequest(id)));
    
    [HttpDelete()]
    public IActionResult Delete(int id)
    {
        var result = _service.MyDelete(id);

        return result.Status switch
        {
            OpStatus.Ok => Ok(result.Value),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }
}
