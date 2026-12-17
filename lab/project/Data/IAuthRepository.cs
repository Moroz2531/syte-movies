using web_dotnet.Models;

namespace web_dotnet.Data;

public interface IAuthRepository
{
    User? GetByEmail(string email);
    void Add(User user);
    void SaveChanges();
}
