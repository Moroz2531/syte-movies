using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class EpisodeRepository(AppDbContext context) : IEpisodeRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Episode?> GetEpisodeAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Episodes.AsNoTracking().FirstOrDefaultAsync(episode => episode.Id == id, cancellationToken);
    }

    public async Task<List<Episode>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Episodes.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Episode episode, CancellationToken cancellationToken = default)
    {
        await _context.Episodes.AddAsync(episode, cancellationToken);
    }

    public async Task UpdateAsync(Episode episode, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Episodes.FirstOrDefaultAsync(e => e.Id == episode.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Entry(existing).CurrentValues.SetValues(episode);
    }

    public async Task DeleteAsync(Episode episode, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Episodes.FirstOrDefaultAsync(e => e.Id == episode.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Episodes.Remove(existing);
    }
}
