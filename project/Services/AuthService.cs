using Microsoft.AspNetCore.Identity;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Data;

namespace web_dotnet.Services;

public class AuthService : IAuthService
{
    private readonly IAuthRepository _rep;
    private readonly IPasswordHasher<User> _hasher;

    public AuthService(IAuthRepository rep, IPasswordHasher<User> hasher)
    {
        _rep = rep;
        _hasher = hasher;
    }

    public RegisterResponse Register(RegisterRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) ||
            string.IsNullOrWhiteSpace(req.Password) ||
            string.IsNullOrWhiteSpace(req.Username))
        {
            return new RegisterResponse(
                StatusCodes.Status400BadRequest,
                "email, password и username обязательны.");
        }

        if (_rep.GetByEmail(req.Email) is not null)
        {
            return new RegisterResponse(
                StatusCodes.Status409Conflict,
                "пользователь с таким email уже существует.");
        }

        var user = new User
        {
            Email = req.Email.Trim(),
            Username = req.Username.Trim()
        };
        user.PasswordHash = _hasher.HashPassword(user, req.Password);

        // 4. Сохранение в БД
        _rep.Add(user);
        _rep.SaveChanges();

        return new RegisterResponse(StatusCodes.Status204NoContent, "");
    }
}
