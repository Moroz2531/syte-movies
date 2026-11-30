namespace web_dotnet.DTOs;

public class JwtOptions
{
    public string Issuer { get; set; } = null!;
    public string Audience { get; set; } = null!;
    public string Key { get; set; } = null!;
    public int LifetimeMinutes { get; set; } = 60;
}