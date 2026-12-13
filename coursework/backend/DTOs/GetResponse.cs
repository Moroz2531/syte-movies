using backend.Models;

namespace backend.DTOs;

public record SeasonResponse(int Id, int SeasonNumber, string Name);

public record MovieGetResponse(int Id, string Name);

public record EpisodeGetOneResponse(string Title, string? Description, string? Video);

public record EpisodeGetAllResponse(int Id, string Name);

public record SeasonGetOneResponse(string Description, List<EpisodeGetAllResponse> Episodes);

public record SerialGetAllResponse(int Id, string Name);

public record SeasonGetAllResponse(int Id, string Name);

public record SerialGetOneResponse(string Description, List<SeasonGetAllResponse> Seasons);
