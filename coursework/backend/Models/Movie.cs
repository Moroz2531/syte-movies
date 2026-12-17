using backend.DTOs;

namespace backend.Models;

public class Movie(ParamObjectMovie param)
{
    private Movie() : this(new ParamObjectMovie(string.Empty, string.Empty, string.Empty)) { }

    public int Id { get; set; }

    public string Title { get; private set; } = param.Title;

    public string IconObjectName { get; private set; } = param.Icon;

    public string DescriptionObjectName { get; private set; } = param.Description;

    public string? VideoObjectName { get; private set; } = param.Video;

    public void ChangeVideo(string objectName)
    {
        VideoObjectName = objectName;
    }
}
