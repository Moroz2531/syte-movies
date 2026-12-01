namespace web_dotnet.DTOs;

public record LoginRequest(string Email, string Password);

public record LoginResponse(string Token);
