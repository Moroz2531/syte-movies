using backend.DTOs;

namespace backend.Services;

public interface IAuthService
{
    Task<Result<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct = default);
    Task<Result<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct = default);
    Task<Result<UserMeResponse>> GetCurrentUserAsync(int userId, CancellationToken ct = default);
}
