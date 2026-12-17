using backend.DTOs;

namespace backend.Services;

public interface IFileStorageService
{
    Task UploadFileAsync(UploadFileParameters param, CancellationToken ct = default);
    Task<string> GetPresignedUrlAsync(string objectName, int expirySeconds = 7200);
    Task StreamFileAsync(string objectName, Stream destination, CancellationToken ct = default);
    Task<MemoryStream> DownloadFileAsync(string objectName, CancellationToken ct = default);
    Task DeleteFileAsync(string objectName, CancellationToken ct = default);
}
