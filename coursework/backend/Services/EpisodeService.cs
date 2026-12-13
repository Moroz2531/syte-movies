using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class EpisodeService(
    IEpisodeRepository episodeRepository,
    IOutboxMessageRepository outboxRepository,
    IUnitOfWork unitOfWork,
    IFileStorageService storage) : IEpisodeService
{
    public async Task<Result<EpisodeGetOneResponse>> GetByIdAsync(int id, CancellationToken ct)
    {
        var episode = await episodeRepository.GetEpisodeAsync(id, ct);

        if (episode is null)
            return Result<EpisodeGetOneResponse>.Failure("episode not found");

        return Result<EpisodeGetOneResponse>.Success(
            new EpisodeGetOneResponse(episode.Title, episode.Description, episode.Video));
    }

    public async Task<Result<int>> CreateEpisodeAsync(CreateEpisodeRequest req, CancellationToken ct)
    {
        string? descriptionObjectName = null;
        string? videoObjectName = null;

        if (req.Description is { Length: > 0 })
        {
            var descriptionParams = new UploadFileParameters(req.Description);
            await storage.UploadFileAsync(descriptionParams, ct);
            descriptionObjectName = descriptionParams.ObjectName;
        }

        if (req.Video is { Length: > 0 })
        {
            var videoParams = new UploadFileParameters(req.Video);
            await storage.UploadFileAsync(videoParams, ct);
            videoObjectName = videoParams.ObjectName;
        }

        var episode = new Episode(
            req.SeasonId,
            new ParamObjectEpisode(req.EpisodeNumber, req.Title, descriptionObjectName, videoObjectName));

        await episodeRepository.AddAsync(episode, ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<int>.Success(episode.Id);
    }

    public async Task<Result<bool>> UpdateEpisodeAsync(UpdateInfoEpisodeRequest req, CancellationToken ct)
    {
        var episode = await episodeRepository.GetEpisodeAsync(req.EpisodeId, ct);

        if (episode is null)
            return Result<bool>.Failure("episode not found");

        string? descriptionObjectName = null;
        string? videoObjectName = null;

        if (req.Info.Description is { Length: > 0 })
        {
            var descriptionParams = new UploadFileParameters(req.Info.Description);
            await storage.UploadFileAsync(descriptionParams, ct);
            descriptionObjectName = descriptionParams.ObjectName;
        }

        if (req.Info.Video is { Length: > 0 })
        {
            var videoParams = new UploadFileParameters(req.Info.Video);
            await storage.UploadFileAsync(videoParams, ct);
            videoObjectName = videoParams.ObjectName;
        }

        var replacedObjectNames = new List<string?>();

        if (descriptionObjectName is not null)
            replacedObjectNames.Add(episode.Description);

        if (videoObjectName is not null)
            replacedObjectNames.Add(episode.Video);

        episode.UpdateInfo(req.Info.EpisodeNumber, req.Info.Title, descriptionObjectName, videoObjectName);

        await episodeRepository.UpdateAsync(episode, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles(replacedObjectNames), ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<bool>.Success(true);
    }

    public async Task DeleteEpisodeAsync(int id, CancellationToken ct)
    {
        var episode = await episodeRepository.GetEpisodeAsync(id, ct);

        if (episode is null)
            return;

        await episodeRepository.DeleteAsync(episode, ct);
        await outboxRepository.AddMessagesAsync(
            OutboxMessage.DeleteFiles([episode.Description, episode.Video]),
            ct);
        await unitOfWork.SaveChangesAsync(ct);
    }
}
