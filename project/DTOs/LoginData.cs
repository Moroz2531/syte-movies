namespace web_dotnet.DTOs;

public record LoginRequest(string Email, string Password);

public record LoginResponse(int Status, string Error, string? Token = null);
