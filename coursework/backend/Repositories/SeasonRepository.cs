using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class SeasonRepository(AppDbContext context) : ISeasonRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Season?> GetSeasonAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Seasons.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public async Task<List<Season>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Seasons.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Season season, CancellationToken cancellationToken = default)
    {
        await _context.Seasons.AddAsync(season, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        await _context.Seasons.Where(s => s.Id == id).ExecuteDeleteAsync(cancellationToken);
    }
}
