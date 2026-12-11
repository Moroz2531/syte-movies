using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class MovieRepository(AppDbContext context) : IMovieRepository
{
    private readonly AppDbContext _context = context;

    public async Task<Movie?> GetMovieAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Movies.AsNoTracking().FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
    }

    public async Task<List<Movie>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Movies.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task UploadAsync(Movie movie, CancellationToken cancellationToken = default)
    {
        await _context.Movies
            .Where(m => m.Id == movie.Id)
            .ExecuteUpdateAsync(s => s
                .SetProperty(m => m.Title, movie.Title)
                .SetProperty(m => m.IconObjectName, movie.IconObjectName)
                .SetProperty(m => m.DescriptionObjectName, movie.DescriptionObjectName)
                .SetProperty(m => m.VideoObjectName, movie.VideoObjectName)
                , cancellationToken);
    }

    public async Task AddAsync(Movie movie, CancellationToken cancellationToken = default)
    {
        await _context.Movies.AddAsync(movie, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        await _context.Movies.Where(m => m.Id == id).ExecuteDeleteAsync(cancellationToken);
    }
}
