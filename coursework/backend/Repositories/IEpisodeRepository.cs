using backend.Models;

namespace backend.Repositories;

public interface IEpisodeRepository
{
    Task<Episode?> GetEpisodeAsync(int id, CancellationToken cancellationToken = default);
    Task<List<Episode>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Episode episode, CancellationToken cancellationToken = default);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
