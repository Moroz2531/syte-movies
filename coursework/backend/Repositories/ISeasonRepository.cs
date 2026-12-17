using backend.Models;

namespace backend.Repositories;

public interface ISeasonRepository
{
    Task<Season?> GetSeasonAsync(int id, CancellationToken cancellationToken = default);
    Task<List<Season>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Season season, CancellationToken cancellationToken = default);
    Task UpdateAsync(Season season, CancellationToken cancellationToken = default);
    Task DeleteAsync(Season season, CancellationToken cancellationToken = default);
}
