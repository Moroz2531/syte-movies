using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Repositories;

namespace backend.Services;

public class MovieService(
    IMovieRepository movieRepository,
    IOutboxMessageRepository outboxRepository,
    IUnitOfWork unitOfWork,
    IFileStorageService fileStorageService) : IMovieService
{
    public async Task<List<MovieGetAllResponse>> GetAll(CancellationToken ct = default)
    {
        var movies = await movieRepository.GetAllAsync(ct);
        return [.. movies.Select(movie => new MovieGetAllResponse(movie.Id, movie.Title, movie.IconObjectName))];
    }

    public async Task<Result<MovieGetOneResponse>> GetById(int id, CancellationToken ct = default)
    {
        var movie = await movieRepository.GetMovieAsync(id, ct);

        if (movie is null)
            return Result<MovieGetOneResponse>.Failure("movie not found");

        return Result<MovieGetOneResponse>.Success(new MovieGetOneResponse(
            movie.Id,
            movie.Title,
            movie.IconObjectName,
            movie.DescriptionObjectName,
            movie.VideoObjectName ?? string.Empty));
    }

    public async Task<Result<int>> CreateMovie(CreateMovieRequest req, CancellationToken ct)
    {
        var posterFileParams = new UploadFileParameters(req.Poster);
        var descriptionFileParams = new UploadFileParameters(req.Description);

        await fileStorageService.UploadFileAsync(posterFileParams, ct);
        await fileStorageService.UploadFileAsync(descriptionFileParams, ct);

        string? videoObjectName = null;

        if (req.Video is not null)
        {
            var videoFileParams = new UploadFileParameters(req.Video);
            await fileStorageService.UploadFileAsync(videoFileParams, ct);
            videoObjectName = videoFileParams.ObjectName;
        }

        var param = new ParamObjectMovie(
            req.Title,
            posterFileParams.ObjectName,
            descriptionFileParams.ObjectName,
            videoObjectName);

        var movie = new Movie(param);

        await movieRepository.AddAsync(movie, ct);
        await unitOfWork.SaveChangesAsync(ct);

        return Result<int>.Success(movie.Id);
    }

    public async Task<bool> UploadVideo(int id, UploadVideoRequest req, CancellationToken ct)
    {
        var movie = await movieRepository.GetMovieAsync(id, ct);

        if (movie is null)
            return false;

        var videoFileParams = new UploadFileParameters(req.Video);
        await fileStorageService.UploadFileAsync(videoFileParams, ct);

        var oldVideoObjectName = movie.VideoObjectName;

        movie.ChangeVideo(videoFileParams.ObjectName);

        await movieRepository.UpdateAsync(movie, ct);
        await outboxRepository.AddMessagesAsync(OutboxMessage.DeleteFiles([oldVideoObjectName]), ct);
        await unitOfWork.SaveChangesAsync(ct);

        return true;
    }

    public async Task DeleteMovie(int id, CancellationToken ct)
    {
        var movie = await movieRepository.GetMovieAsync(id, ct);

        if (movie is null)
            return;

        await movieRepository.DeleteAsync(movie, ct);

        await outboxRepository.AddMessagesAsync(
            OutboxMessage.DeleteFiles([movie.IconObjectName, movie.DescriptionObjectName, movie.VideoObjectName]),
            ct);

        await unitOfWork.SaveChangesAsync(ct);
    }
}
