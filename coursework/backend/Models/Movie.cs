using backend.DTOs;

namespace backend.Models;

public class Movie(ParamObjectMovie param)
{
    public int Id { get; set; }

    public string Title { get; private set; } = param.Title;

    public string IconObjectName { get; private set; } = param.Icon;

    public string DescriptionObjectName { get; private set; } = param.Description;

    public string? VideoObjectName { get; set; } = param.Video;
}
