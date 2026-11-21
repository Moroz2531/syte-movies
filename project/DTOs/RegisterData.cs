namespace web_dotnet.DTOs;


public record RegisterRequest(string Email, string Password, string Username);

public record RegisterResponse(int Status, string Error);
