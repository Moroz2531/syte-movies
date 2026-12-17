using backend.DTOs;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/movies")]
public class FilesController(IFileStorageService storage) : ControllerBase
{
    [Authorize(Policy = "AdminOnly")]
    [HttpPost("upload")]
    [Consumes("multipart/form-data")]
    [DisableRequestSizeLimit]
    [RequestFormLimits(MultipartBodyLengthLimit = long.MaxValue)]
    public async Task<IActionResult> Upload(IFormFile file, CancellationToken ct)
    {
        if (file.Length == 0)
            return BadRequest("the file has a size of zero");

        var uploadParams = new UploadFileParameters(file);

        await storage.UploadFileAsync(uploadParams, ct);

        return Ok(new
        {
            uploadParams.ObjectName,
            uploadParams.Size,
            uploadParams.ContentType
        });
    }

    [HttpGet("url/{*objectName}")]
    public async Task<IActionResult> GetUrl(string objectName, [FromQuery] int expirySeconds = 7200)
    {
        objectName = Uri.UnescapeDataString(objectName);
        var url = await storage.GetPresignedUrlAsync(objectName, expirySeconds);
        return Ok(new { Url = url });
    }

    [HttpGet("file/{*objectName}")]
    public async Task<IActionResult> GetFile(string objectName, CancellationToken ct)
    {
        objectName = Uri.UnescapeDataString(objectName);
        var stream = await storage.DownloadFileAsync(objectName, ct);
        var contentType = GetContentType(objectName);

        return File(stream, contentType, enableRangeProcessing: true);
    }

    [HttpGet("download/{*objectName}")]
    public async Task<IActionResult> DownloadText(string objectName, CancellationToken ct)
    {
        objectName = Uri.UnescapeDataString(objectName);
        var memoryStream = await storage.DownloadFileAsync(objectName, ct);
        var fileName = Path.GetFileName(objectName);
        var contentType = GetContentType(objectName);

        return File(memoryStream, contentType, fileName);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpDelete("{*objectName}")]
    public async Task<IActionResult> Delete(string objectName, CancellationToken ct)
    {
        objectName = Uri.UnescapeDataString(objectName);
        await storage.DeleteFileAsync(objectName, ct);
        return NoContent();
    }

    private static string GetContentType(string objectName)
    {
        var ext = Path.GetExtension(objectName).ToLowerInvariant();
        return ext switch
        {
            ".png" => "image/png",
            ".webp" => "image/webp",
            ".mp4" => "video/mp4",
            ".webm" => "video/webm",
            ".txt" => "text/plain; charset=utf-8",
            _ => "application/octet-stream"
        };
    }
}
