using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace web_dotnet.DTOs;

public class JwtOptions
{
    public string Issuer { get; set; } = "Issuer";
    public string Audience { get; set; } = "Audience";
    public string Key { get; set; } = "Key";
    public int LifeTimeMinutes { get; set; } = 60;

    public SymmetricSecurityKey GetSymmetricSecurityKey() =>
        new(Encoding.UTF8.GetBytes(Key));
}
