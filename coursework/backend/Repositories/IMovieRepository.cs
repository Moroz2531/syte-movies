using backend.Models;

namespace backend.Repositories;

public interface IMovieRepository
{
    Task<Movie?> GetMovieAsync(int id, CancellationToken cancellationToken = default);
    Task<List<Movie>> GetAllAsync(CancellationToken cancellationToken = default);
    Task UploadAsync(Movie movie, CancellationToken cancellationToken = default);
    Task AddAsync(Movie movie, CancellationToken cancellationToken = default);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
    Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
