using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("/api/episode")]
public class EpisodeController(IEpisodeService episodeService) : ControllerBase
{
    [HttpGet()]
    public async Task<ActionResult<EpisodeGetOneResponse>> GetById([FromBody] int id, CancellationToken ct)
    {
        var result = await episodeService.GetByIdAsync(id, ct);

        if (!result.IsSuccess)
            return NotFound(new { error = result.Error });

        return Ok(result.Value);
    }

    [HttpPost("new")]
    [Consumes("multipart/form-data")]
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

    [HttpPut("change")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> Update([FromForm] UpdateInfoEpisodeRequest req, CancellationToken ct)
    {
        if (req.Info.Description is { Length: 0 })
            return BadRequest("the description file has a size of zero");

        if (req.Info.Video is { Length: 0 })
            return BadRequest("the video file has a size of zero");

        var result = await episodeService.UpdateEpisodeAsync(req, ct);

        if (!result.IsSuccess)
            return NotFound(result.Error);

        return NoContent();
    }

    [HttpDelete("delete")]
    public async Task<IActionResult> Delete([FromBody] int id, CancellationToken ct)
    {
        await episodeService.DeleteEpisodeAsync(id, ct);

        return NoContent();
    }
}
