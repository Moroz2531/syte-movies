using backend.Models;

namespace backend.DTOs;

public record MovieGetAllResponse(int Id, string Title, string Poster);

public record MovieGetOneResponse(int Id, string Title, string Poster, string Description, string Video);

public record EpisodeGetOneResponse(int Id, string Title, string Description, string Video);

public record EpisodeGetAllResponse(int Id, string Title);

public record SeasonGetOneResponse(int Id, string Title, string Poster, string Description, List<EpisodeGetAllResponse> Episodes);

public record SerialGetAllResponse(int Id, string Title, string Poster);

public record SeasonGetAllResponse(int Id, string Title);

public record SerialGetOneResponse(int Id, string Title, string Poster, string Description, List<SeasonGetAllResponse> Seasons);
