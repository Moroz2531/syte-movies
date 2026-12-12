using backend.Models;

namespace backend.Repositories;

public interface ISerialRepository
{
    Task<Serial?> GetSerialAsync(int id, CancellationToken cancellationToken = default);
    Task<List<Serial>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Serial serial, CancellationToken cancellationToken = default);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
    Task UpdateAsync(Serial serial, CancellationToken cancellationToken = default);
}
