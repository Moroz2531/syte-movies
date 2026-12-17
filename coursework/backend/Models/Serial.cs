using backend.DTOs;

namespace backend.Models;

public class Serial(ParamObjectSerial param)
{
    private Serial() : this(new ParamObjectSerial(string.Empty, string.Empty, string.Empty)) { }

    public int Id { get; set; }

    public string Title { get; private set; } = param.Title;

    public string Icon { get; private set; } = param.Icon;

    public string Description { get; private set; } = param.Description;

    public List<Season> Seasons { get; private set; } = [];

    public void UpdateInfo(string? title = null, string? icon = null, string? description = null)
    {
        Title = title ?? Title;
        Icon = icon ?? Icon;
        Description = description ?? Description;
    }
}
