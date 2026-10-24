public interface IValeraRepository
{
    Valera? GetById(int id);
    void Add(Valera valera);
    void Update(Valera valera);
    bool Delete(int id);
    bool SaveChanges();
}
