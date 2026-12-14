using backend.DTOs;

namespace backend.Services;

public interface IMovieService
{
    Task<List<MovieGetResponse>> GetAll(CancellationToken ct);
    Task<Result<MovieGetResponse>> GetById(int id, CancellationToken ct);
    Task<Result<int>> CreateMovie(CreateMovieRequest req, CancellationToken ct);
    Task<bool> UploadVideo(int id, UploadVideoRequest req, CancellationToken ct);
    Task DeleteMovie(int id, CancellationToken ct);
}
