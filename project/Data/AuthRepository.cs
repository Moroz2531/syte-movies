using Microsoft.EntityFrameworkCore;
using web_dotnet.Models;

namespace web_dotnet.Data;

public class AuthRepository : IAuthRepository
{
    private readonly AppDbContext _db;

    public AuthRepository(AppDbContext db)
    {
        _db = db;
    }

    public User? GetByEmail(string email)
    {
        var normalized = email.Trim().ToLowerInvariant();
        return _db.Users
            .AsNoTracking()
            .FirstOrDefault(u => u.Email == normalized);
    }

    public void Add(User user)
    {
        _db.Users.Add(user);
    }

    public void SaveChanges()
    {
        _db.SaveChanges();
    }
}
