using web_dotnet.DTOs;

namespace web_dotnet.Services;

public interface IAuthService {
    OpResult<int> Register(RegisterRequest req);
    OpResult<LoginResponse> Login(LoginRequest req);
}
