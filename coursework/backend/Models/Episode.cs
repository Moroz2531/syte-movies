using backend.DTOs;

namespace backend.Models;

public class Episode(int seasonId, ParamObjectEpisode param)
{
    public int Id { get; set; }

    public int SeasonId { get; private set; } = seasonId;

    public int EpisodeNumber { get; private set; } = param.EpisodeNumber;

    public string Title { get; private set; } = param.Title;

    public string? Description { get; private set; } = param.Description;

    public string? Video { get; set; } = param.Video;

    public Season Season { get; private set; } = null!;
}
