namespace backend.Models;

public class Season(int serialId, int seasonNumber, string name)
{
    public int Id { get; set; }

    public int SerialId { get; private set; } = serialId;

    public int SeasonNumber { get; private set; } = seasonNumber;

    public string Name { get; private set; } = name;

    public Serial Serial { get; private set; } = null!;
    public List<Episode> Episodes { get; private set; } = [];
}
