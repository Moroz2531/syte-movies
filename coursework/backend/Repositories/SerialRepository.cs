using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class SerialRepository(AppDbContext context) : ISerialRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Serial?> GetSerialAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Serials
            .AsNoTracking()
            .Include(serial => serial.Seasons)
            .ThenInclude(season => season.Episodes)
            .FirstOrDefaultAsync(serial => serial.Id == id, cancellationToken);
    }

    public async Task<List<Serial>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Serials.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Serial serial, CancellationToken cancellationToken = default)
    {
        await _context.Serials.AddAsync(serial, cancellationToken);
    }

    public async Task UpdateAsync(Serial serial, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Serials.FirstOrDefaultAsync(s => s.Id == serial.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Entry(existing).CurrentValues.SetValues(serial);
    }

    public async Task DeleteAsync(Serial serial, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Serials.FirstOrDefaultAsync(s => s.Id == serial.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Serials.Remove(existing);
    }
}
