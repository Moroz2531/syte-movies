namespace backend.Models;

public class User
{
    private User() { }

    public User(string email, string passwordHash, string role = "User")
    {
        Email = email.Trim().ToLowerInvariant();
        PasswordHash = passwordHash;
        Role = role;
        CreatedAtUtc = DateTime.UtcNow;
    }

    public int Id { get; private set; }

    public string Email { get; private set; } = string.Empty;

    public string PasswordHash { get; private set; } = string.Empty;

    public string Role { get; private set; } = "User";

    public DateTime CreatedAtUtc { get; private set; }
}
