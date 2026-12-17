using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("/api/season")]
public class SeasonController(ISeasonService seasonService) : ControllerBase
{
    [HttpGet("{id:int}/episodes")]
    public async Task<ActionResult<SeasonGetOneResponse>> GetById(int id, CancellationToken ct)
    {
        var result = await seasonService.GetByIdAsync(id, ct);

        if (!result.IsSuccess)
            return NotFound(new { error = result.Error });

        return Ok(result.Value);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpPost("new")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<int>> Create([FromForm] CreateSeasonRequest req, CancellationToken ct)
    {
        if (req.Icon is { Length: 0 })
            return BadRequest("the icon file has a size of zero");

        if (req.Description is { Length: 0 })
            return BadRequest("the description file has a size of zero");

        var result = await seasonService.CreateSeasonAsync(req, ct);

        if (!result.IsSuccess)
            return BadRequest(result.Error);

        return Ok(result.Value);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpPut("change/{id:int}")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> Update(int id, [FromForm] UpdateInfoSeasonRequest req, CancellationToken ct)
    {
        var result = await seasonService.UpdateSeasonAsync(id, req, ct);

        if (!result.IsSuccess)
            return NotFound(result.Error);

        return NoContent();
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpDelete("delete/{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        await seasonService.DeleteSeasonAsync(id, ct);

        return NoContent();
    }
}
