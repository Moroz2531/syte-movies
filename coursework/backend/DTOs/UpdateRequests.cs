namespace backend.DTOs;

public record UploadVideoRequest(int Id, IFormFile Video);

public record UpdateInfoSerialRequest(int Id, CreateSerialRequest Info);

public record UpdateInfoSeasonRequest(int SeasonId, CreateSeasonRequest Info);

public record UpdateInfoEpisodeRequest(int EpisodeId, CreateEpisodeRequest Info);
