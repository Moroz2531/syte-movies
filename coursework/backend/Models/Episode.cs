using backend.DTOs;

namespace backend.Models;

public class Episode(int seasonId, ParamObjectEpisode param)
{
    private Episode() : this(0, new ParamObjectEpisode(0, string.Empty)) { }

    public int Id { get; set; }

    public int SeasonId { get; private set; } = seasonId;

    public int EpisodeNumber { get; private set; } = param.EpisodeNumber;

    public string Title { get; private set; } = param.Title;

    public string? Description { get; private set; } = param.Description;

    public string? Video { get; private set; } = param.Video;

    public Season Season { get; private set; } = null!;

    public void UpdateInfo(int episodeNumber, string title, string? description, string? video)
    {
        EpisodeNumber = episodeNumber;
        Title = title;

        if (description is not null)
            Description = description;

        if (video is not null)
            Video = video;
    }
}
