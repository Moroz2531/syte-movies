using System.ComponentModel.Design.Serialization;
using backend.DTOs;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("/api/serials")]
public class SerialsController(ISerialService serialService) : ControllerBase
{
    [HttpGet()]
    public async Task<ActionResult<List<SerialGetAllResponse>>> GetAll(CancellationToken ct)
    {
        var result = await serialService.GetAllAsync(ct);

        return Ok(result);
    }

    [HttpGet("seasons")]
    public async Task<ActionResult<Result<SerialGetOneResponse>>> GetById([FromBody] int id, CancellationToken ct)
    {
        var result = await serialService.GetByIdAsync(id, ct);

        if (!result.IsSuccess)
            return NotFound(result.Error);

        return Ok(result.Value);
    }

    [HttpPost("new")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> CreateSerial([FromForm] CreateSerialRequest req, CancellationToken ct)
    {
        if (req.Poster.Length == 0 || req.Description.Length == 0)
            return BadRequest("the poster or description has zero length");

        await serialService.CreateSerial(req, ct);

        return Ok();
    }

    [HttpPut("change")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> UpdateInfoSerial([FromForm] UpdateInfoSerialRequest req, CancellationToken ct)
    {
        if (req.Info.Poster.Length == 0 || req.Info.Poster.Length == 0)
            return BadRequest("the poster or description has zero length");

        var result = await serialService.UpdateSerial(req, ct);

        if (!result.IsSuccess)
            return NotFound(result.Error);

        return Ok();
    }

    [HttpDelete("delete")]
    public async Task<IActionResult> DeleteSerial([FromBody] int id, CancellationToken ct)
    {
        await serialService.DeleteSerial(id, ct);

        return Ok();
    }
}
