using backend.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("/api/movies")]
public class MoviesController(IMovieService movieService) : ControllerBase
{
    [HttpGet()]
    public async Task<ActionResult<List<MovieGetAllResponse>>> GetAll(CancellationToken ct)
    {
        var result = await movieService.GetAll(ct);

        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<MovieGetOneResponse>> GetById(int id, CancellationToken ct)
    {
        var result = await movieService.GetById(id, ct);

        if (!result.IsSuccess)
            return NotFound(new {error = result.Error});

        return Ok(result.Value);
    }

    [HttpPost("new")]
    [Authorize(Policy = "AdminOnly")]
    [Consumes("multipart/form-data")]
    [DisableRequestSizeLimit]
    [RequestFormLimits(MultipartBodyLengthLimit = long.MaxValue)]
    public async Task<ActionResult<int>> CreateMovie([FromForm] CreateMovieRequest request, CancellationToken ct)
    {
        if (request.Poster.Length == 0 || request.Description.Length == 0)
            return BadRequest("the poster or decription files has a size of zero");

        if (request.Video is { Length: 0 })
            return BadRequest("the video file has a size of zero");

        var result = await movieService.CreateMovie(request, ct);

        return Ok(result.Value);
    }

    [HttpPut("{id:int}/change")]
    [Authorize(Policy = "AdminOnly")]
    [Consumes("multipart/form-data")]
    [DisableRequestSizeLimit]
    [RequestFormLimits(MultipartBodyLengthLimit = long.MaxValue)]
    public async Task<IActionResult> UploadVideo(int id, [FromForm] UploadVideoRequest req, CancellationToken ct)
    {
        if (req.Video.Length == 0)
            return BadRequest("the video file has a size of zero");

        var result = await movieService.UploadVideo(id, req, ct);

        if (result == false)
            return NotFound();

        return Ok();
    }

    [HttpDelete("delete/{id:int}")]
    [Authorize(Policy = "AdminOnly")]
    public async Task<IActionResult> DeleteMovie(int id, CancellationToken ct)
    {
        await movieService.DeleteMovie(id, ct);

        return Ok();
    }
}
