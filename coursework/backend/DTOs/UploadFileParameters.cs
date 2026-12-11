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
            ".mp4" or ".mkv" or ".avi" => "videos",
            ".txt" or ".srt" or ".json" => "texts",
            _ when file.ContentType.StartsWith("video/", StringComparison.OrdinalIgnoreCase) => "videos",
            _ when file.ContentType.StartsWith("icon/", StringComparison.OrdinalIgnoreCase) => "icons",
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
