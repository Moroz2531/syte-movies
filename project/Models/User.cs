namespace web_dotnet.Models;

using System.Text.Json.Serialization;

public class User(string email, string username, string? password, string? role)
{
    public int Id { get; private set; }
    public string Email { get; private set; } = email;
    public string Username { get; private set; } = username;
    public string Password { get; set; } = password ?? "";
    public string Role { get; private set; } = role ?? "User";
    public List<Valera> Marginals { get; set; } = [];
}
