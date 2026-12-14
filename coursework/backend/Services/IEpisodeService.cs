using backend.DTOs;

namespace backend.Services;

public interface IEpisodeService
{
    Task<Result<EpisodeGetOneResponse>> GetByIdAsync(int id, CancellationToken ct);

    Task<Result<int>> CreateEpisodeAsync(CreateEpisodeRequest req, CancellationToken ct);

    Task<Result<bool>> UpdateEpisodeAsync(int id, UpdateInfoEpisodeRequest req, CancellationToken ct);

    Task DeleteEpisodeAsync(int id, CancellationToken ct);
}
