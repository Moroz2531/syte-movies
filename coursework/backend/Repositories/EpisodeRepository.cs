using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class EpisodeRepository(AppDbContext context) : IEpisodeRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Episode?> GetEpisodeAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Episodes.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, cancellationToken);
    }

    public async Task<List<Episode>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Episodes.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Episode episode, CancellationToken cancellationToken = default)
    {
        await _context.Episodes.AddAsync(episode, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        await _context.Episodes.Where(e => e.Id == id).ExecuteDeleteAsync(cancellationToken);
    }
}
