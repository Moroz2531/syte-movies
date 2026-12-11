using backend.Models;

namespace backend.Repositories;

public interface IStorageRepository
{
    Task<Storage?> GetStorageAsync(int id, CancellationToken cancellationToken = default);
    Task<List<Storage>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Storage storage, CancellationToken cancellationToken = default);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
