using backend.DTOs;
using Minio;
using Minio.DataModel.Args;

namespace backend.Services;

public class FileStorageService(IMinioClient minioClient) : IFileStorageService
{
    private const string BucketName = "cinema";

    // проверка
    private async Task EnsureBucketExistsAsync(CancellationToken ct = default)
    {
        var beArgs = new BucketExistsArgs().WithBucket(BucketName);
        bool found = await minioClient.BucketExistsAsync(beArgs, ct);
        
        if (!found)
        {
            var mbArgs = new MakeBucketArgs().WithBucket(BucketName);
            await minioClient.MakeBucketAsync(mbArgs, ct);
        }
    }

    // загрузка файла (видео/текст)
    public async Task UploadFileAsync(UploadFileParameters param, CancellationToken ct = default)
    {
        await EnsureBucketExistsAsync(ct);

        var putObjectArgs = new PutObjectArgs()
            .WithBucket(BucketName)
            .WithObject(param.ObjectName)
            .WithStreamData(param.StreamData)
            .WithObjectSize(param.Size)
            .WithContentType(param.ContentType);

        await minioClient.PutObjectAsync(putObjectArgs, ct);
    }

    // создание временной ссылки
    public async Task<string> GetPresignedUrlAsync(string objectName, int expirySeconds = 7200)
    {
        var args = new PresignedGetObjectArgs()
            .WithBucket(BucketName)
            .WithObject(objectName)
            .WithExpiry(expirySeconds);

        return await minioClient.PresignedGetObjectAsync(args);
    }

    // если лень покупать сервер для MinIO. Прокси через main
    public async Task StreamFileAsync(string objectName, Stream destination, CancellationToken ct = default)
    {
        var getObjectArgs = new GetObjectArgs()
            .WithBucket(BucketName)
            .WithObject(objectName)
            .WithCallbackStream(async (stream, token) =>
            {
                await stream.CopyToAsync(destination, token);
            });

        await minioClient.GetObjectAsync(getObjectArgs, ct);
    }

    // только для небольших файлов (до 50 мб)
    public async Task<MemoryStream> DownloadFileAsync(string objectName, CancellationToken ct = default)
    {
        var memoryStream = new MemoryStream();
        
        var getObjectArgs = new GetObjectArgs() 
            .WithBucket(BucketName)
            .WithObject(objectName)
            .WithCallbackStream(stream => stream.CopyTo(memoryStream));

        await minioClient.GetObjectAsync(getObjectArgs, ct);
        memoryStream.Position = 0;
        return memoryStream;
    }

    // delete
    public async Task DeleteFileAsync(string objectName, CancellationToken ct = default)
    {
        var removeArgs = new RemoveObjectArgs()
            .WithBucket(BucketName)
            .WithObject(objectName);

        await minioClient.RemoveObjectAsync(removeArgs, ct);
    }
}
