using web_dotnet.DTOs;

namespace web_dotnet.Services;

public interface IAuthService {
    RegisterResponse Register(RegisterRequest req);
    LoginResponse Login(LoginRequest req);
}
