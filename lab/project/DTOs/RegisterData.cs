using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

namespace web_dotnet.DTOs;


public class RegisterRequest
{
    [Required, EmailAddress]
    public string Email { get; init; } = default!;

    [Required]
    public string Username { get; init; } = default!;

    [Required, PasswordPropertyText]
    public string Password { get; init; } = default!;
}
