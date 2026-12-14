using backend.DTOs;

namespace backend.Models;

public class Season(int serialId, ParamObjectSeason param)
{
    private Season() : this(0, new ParamObjectSeason(0)) { }

    public int Id { get; set; }

    public int SerialId { get; private set; } = serialId;

    public int SeasonNumber { get; private set; } = param.SeasonNumber;

    public string? Title { get; private set; } = param.Title;

    public string? Icon { get; private set; } = param.Icon;

    public string? Description { get; private set; } = param.Description;

    public Serial Serial { get; private set; } = null!;
    public List<Episode> Episodes { get; private set; } = [];

    public void UpdateInfo(int? seasonNumber = null, string? title = null, string? icon = null, string? description = null)
    {
        SeasonNumber = seasonNumber ?? SeasonNumber;
        Title = title ?? Title;
        Icon = icon ?? Icon;
        Description = description ?? Description;
    }
}
