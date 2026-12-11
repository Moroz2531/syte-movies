using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public sealed class UploadFileDto
{
    [Required(ErrorMessage = "need file")]
    public required IFormFile File { get; init; }
}
