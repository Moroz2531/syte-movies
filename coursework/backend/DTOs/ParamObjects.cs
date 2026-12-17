namespace backend.DTOs;

public record ParamObjectEpisode(int EpisodeNumber, string Title, string? Description = null, string? Video = null);

public record ParamObjectMovie(string Title, string Icon, string Description, string? Video = null);

public record ParamObjectSeason(int SeasonNumber, string? Title = null, string? Icon = null, string? Description = null);

public record ParamObjectSerial(string Title, string Icon, string Description);
