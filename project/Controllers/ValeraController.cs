using Microsoft.AspNetCore.Mvc;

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
            OpStatus.Ok => NoContent(),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)
        };
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var result = _service.Delete(id);

        return result.Status switch
        {
            OpStatus.Ok => NoContent(),
            OpStatus.NotFound => NotFound(),
            OpStatus.Error => BadRequest(),
            _ => StatusCode(500)  
        };
    }
}
