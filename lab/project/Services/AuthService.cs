using Microsoft.AspNetCore.Identity;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Data;
using Microsoft.Extensions.Options;
using System.Security.Claims;
using web_dotnet.Exceptions;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;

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

    public OpResult<int> Register(RegisterRequest req)
    {
        // исключения - дорого. Используем GetByEmail
        if (_rep.GetByEmail(req.Email) is not null)
            return OpResult<int>.Forbidden();

        var user = new User(req.Email, req.Username, null, null);
        user.Password = _hasher.HashPassword(user, req.Password);

        try 
        {
            _rep.Add(user);
        } 
        catch(DuplicateEmailException)
        {
            return OpResult<int>.Forbidden();
        }
        return OpResult<int>.Ok(StatusCodes.Status204NoContent);
    }

    public OpResult<LoginResponse> Login(LoginRequest req)
    {
        var user = _rep.GetByEmail(req.Email);

        if (user is null)
            return OpResult<LoginResponse>.NotFound();
        
        var verifyResult = _hasher.VerifyHashedPassword(user, user.Password, req.Password);

        if (verifyResult == PasswordVerificationResult.Failed)
        {
            return OpResult<LoginResponse>.Error();
        } 
        else if (verifyResult == PasswordVerificationResult.SuccessRehashNeeded) 
        {
            user.Password = _hasher.HashPassword(user, req.Password);    
            _rep.SaveChanges();   
        }

        // Возвращаем результат с Jwt токеном
        return OpResult<LoginResponse>.Ok(new LoginResponse(GenerateToken(user)));
    }

    private string GenerateToken(User user)
    {
        var claims = new List<Claim> 
        {
            new(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new(ClaimTypes.Email, user.Email),
            new(ClaimTypes.Role, user.Role)
        };

        var jwt = new JwtSecurityToken(
            issuer: _jwt.Issuer,
            audience: _jwt.Audience,
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(_jwt.LifeTimeMinutes),
            signingCredentials: new SigningCredentials(_jwt.GetSymmetricSecurityKey(), SecurityAlgorithms.HmacSha256)
        );

        return new JwtSecurityTokenHandler().WriteToken(jwt);
    }
}
