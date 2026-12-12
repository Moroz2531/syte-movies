using backend.DTOs;
using backend.Models;
using backend.Repositories;
using CommunityToolkit.HighPerformance.Helpers;

namespace backend.Services;

public class SerialService(ISerialRepository serialRepository, IFileStorageService storage) : ISerialService
{
    public async Task<List<SerialGetAllResponse>> GetAllAsync(CancellationToken ct)
    {
        var serial = await serialRepository.GetAllAsync(ct);

        return [.. serial.Select(s => new SerialGetAllResponse(s.Id, s.Title))];
    }

    public async Task<Result<SerialGetOneResponse>> GetByIdAsync(int id, CancellationToken ct)
    {
        var serial = await serialRepository.GetSerialAsync(id, ct);

        if (serial is null)
            return Result<SerialGetOneResponse>.Failure("serial not found");

        var result = new SerialGetOneResponse(serial.Description, [.. serial.Seasons.Select(s => new SeasonGetAllResponse(s.Id, s.Title ?? ""))]);

        return Result<SerialGetOneResponse>.Success(result);
    }

    public async Task CreateSerial(CreateSerialRequest req, CancellationToken ct)
    {
        var posterParams = new UploadFileParameters(req.Poster);
        var descriptionParams = new UploadFileParameters(req.Description);

        await storage.UploadFileAsync(posterParams, ct);
        await storage.UploadFileAsync(descriptionParams, ct);

        var serial = new Serial(new ParamObjectSerial(req.Title, posterParams.ObjectName, descriptionParams.ObjectName));

        await serialRepository.AddAsync(serial, ct);
    }

    public async Task<Result<bool>> UpdateSerial(UpdateInfoSerialRequest req, CancellationToken ct)
    {
        var serial = await serialRepository.GetSerialAsync(req.Id, ct);

        if (serial is null)
            return Result<bool>.Failure("serial not found");

        var posterParams = new UploadFileParameters(req.Info.Poster);
        var descriptionParams = new UploadFileParameters(req.Info.Description);

        await storage.UploadFileAsync(posterParams, ct);
        await storage.UploadFileAsync(descriptionParams, ct);

        var oldPoster = serial.Icon;
        var oldDescription = serial.Description;

        serial.UpdateInfo(req.Info.Title, posterParams.ObjectName, descriptionParams.ObjectName);
        
        await serialRepository.UpdateAsync(serial, ct);

        await storage.DeleteFileAsync(oldPoster, ct);
        await storage.DeleteFileAsync(oldDescription, ct);

        return Result<bool>.Success(true);
    }

    public async Task DeleteSerial(int id, CancellationToken ct)
    {
        await serialRepository.DeleteAsync(id, ct);

        // реализовать outbox.
    }
}
