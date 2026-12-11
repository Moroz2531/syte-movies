namespace backend.Models;

public class Episode(int seasonId, int episodeNumber, string name)
{
    public int Id { get; set; }

    public int SeasonId { get; private set; } = seasonId;

    public int EpisodeNumber { get; private set; } = episodeNumber;

    public string Name { get; private set; } = name;

    public Season Season { get; private set; } = null!;
}
