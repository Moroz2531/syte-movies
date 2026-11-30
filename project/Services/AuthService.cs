using Microsoft.AspNetCore.Identity;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Data;
using Microsoft.Extensions.Options;
using System.Security.Claims;

namespace web_dotnet.Services;

public class AuthService : IAuthService
{
    private readonly IAuthRepository _rep;
    private readonly IPasswordHasher<User> _hasher;
    private readonly JwtOptions _jwt;

    public AuthService(IAuthRepository rep, IPasswordHasher<User> hasher, IOptions<JwtOptions> jwt)
    {
        _rep = rep;
        _hasher = hasher;
        _jwt = jwt.Value;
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

        var user = new User
        {
            Email = req.Email.Trim(),
            Username = req.Username.Trim()
        };
        user.PasswordHash = _hasher.HashPassword(user, req.Password);

        try
        {
            _rep.Add(user);
            _rep.SaveChanges();
        }
        catch (Exception)
        {
            return new RegisterResponse(StatusCodes.Status409Conflict, "пользователь с таким email уже существует.");
        }

        return new RegisterResponse(StatusCodes.Status204NoContent, "");
    }

    public LoginResponse Login(LoginRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Password))
        {
            return new LoginResponse(StatusCodes.Status400BadRequest, "email и пароль обязательны.");
        }

        var user = _rep.GetByEmail(req.Email);

        if (user is null)
        {
            return new LoginResponse(StatusCodes.Status401Unauthorized, "неверный email или пароль.");
        }

        var verify = _hasher.VerifyHashedPassword(user, user.PasswordHash, req.Password);
        if (verify == PasswordVerificationResult.Failed)
        {
            return new LoginResponse(StatusCodes.Status401Unauthorized, "Неверный email или пароль.");
        }

        if (verify == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = _hasher.HashPassword(user, req.Password);
            _rep.SaveChanges();
        }

        var token = GenerateToken(user);
        return new LoginResponse(StatusCodes.Status200OK, "", token);
    }

    private string GenerateToken(User user)
    {
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var creds = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwt.Key)),
            SecurityAlgorithms.HmacSha256);
            
        var token = new JwtSecurityToken(
            issuer: _jwt.Issuer,
            audience: _jwt.Audience,
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(_jwt.LifetimeMinutes),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
