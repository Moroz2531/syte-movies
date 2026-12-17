namespace backend.DTOs;

public record UploadVideoRequest(IFormFile Video);

public record UpdateInfoSerialRequest(string? Title, IFormFile? Poster, IFormFile? Description);

public record UpdateInfoSeasonRequest(int? SeasonNumber, string? Title, IFormFile? Poster, IFormFile? Description);

public record UpdateInfoEpisodeRequest(int? EpisodeNumber, string? Title, IFormFile? Description, IFormFile? Video);
