using Microsoft.AspNetCore.Identity;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Data;
using Microsoft.Extensions.Options;
using System.Security.Claims;
using web_dotnet.Exceptions;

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
}
