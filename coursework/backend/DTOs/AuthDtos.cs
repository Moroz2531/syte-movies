using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public record RegisterRequest(
    [Required, EmailAddress, MaxLength(256)] string Email,
    [Required] string Password);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password);

public record AuthResponse(
    string AccessToken,
    DateTime ExpiresAtUtc,
    string TokenType,
    int UserId,
    string Email,
    string Role);

public record UserMeResponse(int Id, string Email, string Role, DateTime CreatedAtUtc);
