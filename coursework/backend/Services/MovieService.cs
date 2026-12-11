using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class MovieService(IMovieRepository movieRepository, IFileStorageService fileStorageService) : IMovieService
{
    public async Task<List<MovieGetResponse>> GetAll(CancellationToken ct = default)
    {
        var movies = await movieRepository.GetAllAsync(ct);
        return [.. movies.Select(m => new MovieGetResponse(m.Id, m.Title))];
    }
    public async Task<Result<MovieGetResponse>> GetById(int id, CancellationToken ct = default) 
    {
        var movie = await movieRepository.GetMovieAsync(id, ct);

        if (movie is null)
            return Result<MovieGetResponse>.Failure("movie not found");
        return Result<MovieGetResponse>.Success(new MovieGetResponse(movie.Id, movie.Title));
    }
    public async Task<Result<int>> CreateMovie(CreateMovieRequest req, CancellationToken ct)
    {
        var posterFileParams = new UploadFileParameters(req.Poster);
        var descriptionFileParams = new UploadFileParameters(req.Description);

        await fileStorageService.UploadFileAsync(posterFileParams, ct);
        await fileStorageService.UploadFileAsync(descriptionFileParams, ct);

        var param = new ParamObjectMovie(req.Title, posterFileParams.ObjectName, descriptionFileParams.ObjectName);
        var movie = new Movie(param);

        await movieRepository.AddAsync(movie, ct);

        if (req.Video is not null)
        {
            await UploadVideo(new UploadVideoRequest(movie.Id, req.Video), ct);
        }
        return Result<int>.Success(movie.Id);
    }

    public async Task<bool> UploadVideo(UploadVideoRequest req, CancellationToken ct)
    {
        var movie = await movieRepository.GetMovieAsync(req.Id, ct);

        if (movie is null)
            return false;

        var videoFileParams = new UploadFileParameters(req.Video);
        await fileStorageService.UploadFileAsync(videoFileParams, ct);

        var oldVideoObjectName = movie.VideoObjectName;

        movie.VideoObjectName = videoFileParams.ObjectName;
        await movieRepository.UploadAsync(movie, ct);

        if (oldVideoObjectName is not null)
        {
            await fileStorageService.DeleteFileAsync(movie.VideoObjectName, ct);
        }

        return true;
    }

    public async Task DeleteMovie(int id, CancellationToken ct)
    {
        await movieRepository.DeleteAsync(id, ct);
    }
}
