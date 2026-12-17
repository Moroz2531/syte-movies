using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("/api/episode")]
public class EpisodeController(IEpisodeService episodeService) : ControllerBase
{
    [HttpGet("{id:int}")]
    public async Task<ActionResult<EpisodeGetOneResponse>> GetById(int id, CancellationToken ct)
    {
        var result = await episodeService.GetByIdAsync(id, ct);

        if (!result.IsSuccess)
            return NotFound(new { error = result.Error });

        return Ok(result.Value);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpPost("new")]
    [Consumes("multipart/form-data")]
    [DisableRequestSizeLimit]
    public async Task<ActionResult<int>> Create([FromForm] CreateEpisodeRequest req, CancellationToken ct)
    {
        if (req.Description is { Length: 0 })
            return BadRequest("the description file has a size of zero");

        if (req.Video is { Length: 0 })
            return BadRequest("the video file has a size of zero");

        var result = await episodeService.CreateEpisodeAsync(req, ct);

        if (!result.IsSuccess)
            return BadRequest(result.Error);

        return Ok(result.Value);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpPut("change/{id:int}")]
    [Consumes("multipart/form-data")]
    [DisableRequestSizeLimit]
    public async Task<IActionResult> Update(int id, [FromForm] UpdateInfoEpisodeRequest req, CancellationToken ct)
    {
        var result = await episodeService.UpdateEpisodeAsync(id, req, ct);

        if (!result.IsSuccess)
            return NotFound(result.Error);

        return NoContent();
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpDelete("delete/{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        await episodeService.DeleteEpisodeAsync(id, ct);

        return NoContent();
    }
}
