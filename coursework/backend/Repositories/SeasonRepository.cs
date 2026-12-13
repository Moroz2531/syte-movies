using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class SeasonRepository(AppDbContext context) : ISeasonRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Season?> GetSeasonAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Seasons
            .AsNoTracking()
            .Include(season => season.Episodes)
            .FirstOrDefaultAsync(season => season.Id == id, cancellationToken);
    }

    public async Task<List<Season>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Seasons.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Season season, CancellationToken cancellationToken = default)
    {
        await _context.Seasons.AddAsync(season, cancellationToken);
    }

    public async Task UpdateAsync(Season season, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Seasons.FirstOrDefaultAsync(s => s.Id == season.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Entry(existing).CurrentValues.SetValues(season);
    }

    public async Task DeleteAsync(Season season, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Seasons.FirstOrDefaultAsync(s => s.Id == season.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Seasons.Remove(existing);
    }
}
