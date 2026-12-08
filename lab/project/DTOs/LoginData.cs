using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

namespace web_dotnet.DTOs;

public class LoginRequest
{
    [Required, EmailAddress]
    public string Email { get; init; } = default!;

    [Required, PasswordPropertyText]
    public string Password { get; init; } = default!;
}

public record LoginResponse(string Token);
