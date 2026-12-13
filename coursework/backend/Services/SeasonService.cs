using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class SeasonService(
    ISeasonRepository seasonRepository,
    IOutboxMessageRepository outboxRepository,
    IUnitOfWork unitOfWork,
    IFileStorageService storage) : ISeasonService
{
    public async Task<Result<SeasonGetOneResponse>> GetByIdAsync(int id, CancellationToken ct)
    {
        var season = await seasonRepository.GetSeasonAsync(id, ct);

        if (season is null)
            return Result<SeasonGetOneResponse>.Failure("season not found");

        var result = new SeasonGetOneResponse(
            season.Description ?? string.Empty,
            [.. season.Episodes
                .OrderBy(episode => episode.EpisodeNumber)
                .Select(episode => new EpisodeGetAllResponse(episode.Id, episode.Title))]);

        return Result<SeasonGetOneResponse>.Success(result);
    }

    public async Task<Result<int>> CreateSeasonAsync(CreateSeasonRequest req, CancellationToken ct)
    {
        string? iconObjectName = null;
        string? descriptionObjectName = null;

        if (req.Icon is { Length: > 0 })
        {
            var iconParams = new UploadFileParameters(req.Icon);
            await storage.UploadFileAsync(iconParams, ct);
            iconObjectName = iconParams.ObjectName;
        }

        if (req.Description is { Length: > 0 })
        {
            var descriptionParams = new UploadFileParameters(req.Description);
            await storage.UploadFileAsync(descriptionParams, ct);
            descriptionObjectName = descriptionParams.ObjectName;
        }

        var season = new Season(
            req.SerialId,
            new ParamObjectSeason(req.SeasonNumber, req.Title, iconObjectName, descriptionObjectName));

        await seasonRepository.AddAsync(season, ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<int>.Success(season.Id);
    }

    public async Task<Result<bool>> UpdateSeasonAsync(UpdateInfoSeasonRequest req, CancellationToken ct)
    {
        var season = await seasonRepository.GetSeasonAsync(req.SeasonId, ct);

        if (season is null)
            return Result<bool>.Failure("season not found");

        string? iconObjectName = null;
        string? descriptionObjectName = null;

        if (req.Info.Icon is { Length: > 0 })
        {
            var iconParams = new UploadFileParameters(req.Info.Icon);
            await storage.UploadFileAsync(iconParams, ct);
            iconObjectName = iconParams.ObjectName;
        }

        if (req.Info.Description is { Length: > 0 })
        {
            var descriptionParams = new UploadFileParameters(req.Info.Description);
            await storage.UploadFileAsync(descriptionParams, ct);
            descriptionObjectName = descriptionParams.ObjectName;
        }

        var replacedObjectNames = new List<string?>();

        if (iconObjectName is not null)
            replacedObjectNames.Add(season.Icon);

        if (descriptionObjectName is not null)
            replacedObjectNames.Add(season.Description);

        season.UpdateInfo(req.Info.SeasonNumber, req.Info.Title, iconObjectName, descriptionObjectName);

        await seasonRepository.UpdateAsync(season, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles(replacedObjectNames), ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<bool>.Success(true);
    }

    public async Task DeleteSeasonAsync(int id, CancellationToken ct)
    {
        var season = await seasonRepository.GetSeasonAsync(id, ct);

        if (season is null)
            return;

        var objectNames = new List<string?> { season.Icon, season.Description };

        foreach (var episode in season.Episodes)
        {
            objectNames.Add(episode.Description);
            objectNames.Add(episode.Video);
        }

        await seasonRepository.DeleteAsync(season, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles(objectNames), ct);
        await unitOfWork.SaveChangesAsync(ct);
    }
}
