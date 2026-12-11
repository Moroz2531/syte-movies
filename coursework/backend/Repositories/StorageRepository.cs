using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class StorageRepository(AppDbContext context) : IStorageRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Storage?> GetStorageAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Storages.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public async Task<List<Storage>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Storages.AsNoTracking().ToListAsync(cancellationToken); 
    }

    public async Task AddAsync(Storage storage, CancellationToken cancellationToken = default)
    {
        await _context.Storages.AddAsync(storage, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        await _context.Storages.Where(s => s.Id == id).ExecuteDeleteAsync(cancellationToken);
    }
}
