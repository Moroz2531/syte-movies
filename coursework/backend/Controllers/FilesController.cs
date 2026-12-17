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

    [HttpGet("download/{*objectName}")]
    public async Task<IActionResult> DownloadText(string objectName, CancellationToken ct)
    {
        objectName = Uri.UnescapeDataString(objectName);
        var memoryStream = await storage.DownloadFileAsync(objectName, ct);
        var fileName = Path.GetFileName(objectName);
        
        return File(memoryStream, "application/octet-stream", fileName);
    }

    [Authorize(Policy = "AdminOnly")]
    [HttpDelete("{*objectName}")]
    public async Task<IActionResult> Delete(string objectName, CancellationToken ct)
    {
        objectName = Uri.UnescapeDataString(objectName);
        await storage.DeleteFileAsync(objectName, ct);
        return NoContent();
    }
}
