using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class SerialRepository(AppDbContext context) : ISerialRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Serial?> GetSerialAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Serials.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public async Task<List<Serial>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Serials.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Serial serial, CancellationToken cancellationToken = default)
    {
        await _context.Serials.AddAsync(serial, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        await _context.Serials.Where(s => s.Id == id).ExecuteDeleteAsync(cancellationToken);
    }

    public async Task UpdateAsync(Serial serial, CancellationToken cancellationToken = default)
    {
        _context.Serials.Update(serial);
        await _context.SaveChangesAsync(cancellationToken);
    }
}
