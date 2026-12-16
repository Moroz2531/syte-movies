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
            new EpisodeGetOneResponse(
                episode.Id,
                episode.Title,
                episode.Description ?? string.Empty,
                episode.Video ?? string.Empty));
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

    public async Task<Result<bool>> UpdateEpisodeAsync(int id, UpdateInfoEpisodeRequest req, CancellationToken ct)
    {
        var episode = await episodeRepository.GetEpisodeAsync(id, ct);

        if (episode is null)
            return Result<bool>.Failure("episode not found");

        if (req.Description is not null)
        {
            var descriptionParams = new UploadFileParameters(req.Description);
            await storage.UploadFileAsync(descriptionParams, ct);
            await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles([episode.Description]), ct);
            episode.UpdateInfo(null, null, descriptionParams.ObjectName);
        }

        if (req.Video is not null)
        {
            var videoParams = new UploadFileParameters(req.Video);
            await storage.UploadFileAsync(videoParams, ct);
            await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles([episode.Video]), ct);
            episode.UpdateInfo(null, null, null, videoParams.ObjectName);
        }

        episode.UpdateInfo(req.EpisodeNumber, req.Title);

        await episodeRepository.UpdateAsync(episode, ct);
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
