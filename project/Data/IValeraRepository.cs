using web_dotnet.Models;

namespace web_dotnet.Data;

public interface IValeraRepository
{
    Valera? GetById(int id);
    List<Valera> GetAll();
    void Add(Valera valera);
    void Update(Valera valera);
    bool Delete(int id);
    bool SaveChanges();
}
