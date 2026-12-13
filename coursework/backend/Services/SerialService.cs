using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class SerialService(
    ISerialRepository serialRepository,
    IOutboxMessageRepository outboxRepository,
    IUnitOfWork unitOfWork,
    IFileStorageService storage) : ISerialService
{
    public async Task<List<SerialGetAllResponse>> GetAllAsync(CancellationToken ct)
    {
        var serials = await serialRepository.GetAllAsync(ct);

        return [.. serials.Select(serial => new SerialGetAllResponse(serial.Id, serial.Title))];
    }

    public async Task<Result<SerialGetOneResponse>> GetByIdAsync(int id, CancellationToken ct)
    {
        var serial = await serialRepository.GetSerialAsync(id, ct);

        if (serial is null)
            return Result<SerialGetOneResponse>.Failure("serial not found");

        var result = new SerialGetOneResponse(
            serial.Description,
            [.. serial.Seasons.Select(season => new SeasonGetAllResponse(season.Id, season.Title ?? string.Empty))]);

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
        await unitOfWork.SaveChangesAsync(ct);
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

        var replacedObjectNames = new List<string?> { serial.Icon, serial.Description };

        serial.UpdateInfo(req.Info.Title, posterParams.ObjectName, descriptionParams.ObjectName);

        await serialRepository.UpdateAsync(serial, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles(replacedObjectNames), ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<bool>.Success(true);
    }

    public async Task DeleteSerial(int id, CancellationToken ct)
    {
        var serial = await serialRepository.GetSerialAsync(id, ct);

        if (serial is null)
            return;

        var objectNames = new List<string?> { serial.Icon, serial.Description };

        foreach (var season in serial.Seasons)
        {
            objectNames.Add(season.Icon);
            objectNames.Add(season.Description);
            objectNames.AddRange(season.Episodes.Select(episode => episode.Video));
        }

        await serialRepository.DeleteAsync(serial, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles(objectNames), ct);
        await unitOfWork.SaveChangesAsync(ct);
    }
}
