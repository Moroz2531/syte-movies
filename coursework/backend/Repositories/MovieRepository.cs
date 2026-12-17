using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class MovieRepository(AppDbContext context) : IMovieRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Movie?> GetMovieAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Movies.AsNoTracking().FirstOrDefaultAsync(movie => movie.Id == id, cancellationToken);
    }

    public async Task<List<Movie>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Movies.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Movie movie, CancellationToken cancellationToken = default)
    {
        await _context.Movies.AddAsync(movie, cancellationToken);
    }

    public async Task UpdateAsync(Movie movie, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Movies.FirstOrDefaultAsync(m => m.Id == movie.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Entry(existing).CurrentValues.SetValues(movie);
    }

    public async Task DeleteAsync(Movie movie, CancellationToken cancellationToken = default)
    {
        var existing = await _context.Movies.FirstOrDefaultAsync(m => m.Id == movie.Id, cancellationToken);

        if (existing is null)
            return;

        _context.Movies.Remove(existing);
    }
}
