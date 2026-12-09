namespace backend.Models;

public class Episode(int serialId, int seasonNumber, int episodeNumber, string path)
{
    public int Id { get; set; }

    public int SerialId { get; private set; } = serialId;

    public int SeasonNumber { get; private set; } = seasonNumber;

    public int EpisodeNumber { get; private set; } = episodeNumber;

    public string Path { get; private set; } = path;
}
