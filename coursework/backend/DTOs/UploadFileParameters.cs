namespace backend.DTOs;

public class UploadFileParameters
{
    public string ObjectName { get; init; }
    public string ContentType { get; init; }
    public Stream StreamData { get; init; }
    public long Size { get; init; }

    public UploadFileParameters(IFormFile file)
    {
        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();

        var folder = ext switch
        {
            ".mp4" or ".mkv" or ".avi" or ".mov" or ".webm" => "videos",
            ".txt" or ".srt" or ".json" => "texts",
            ".png" or ".jpg" or ".jpeg" or ".webp" or ".gif" or ".bmp" or ".svg" => "icons",
            _ when file.ContentType.StartsWith("video/", StringComparison.OrdinalIgnoreCase) => "videos",
            _ when file.ContentType.StartsWith("image/", StringComparison.OrdinalIgnoreCase) => "icons",
            _ => "other"
        };

        ContentType = file.ContentType switch
        {
            "text/plain" => "text/plain; charset=utf-8",
            "" or null => "application/octet-stream",
            _ => file.ContentType
        };

        ObjectName = $"{folder}/{Guid.NewGuid()}{ext}";
        StreamData = file.OpenReadStream();
        Size = file.Length;
    }
}
