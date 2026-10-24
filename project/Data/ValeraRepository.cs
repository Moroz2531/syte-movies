using Microsoft.EntityFrameworkCore;

public class ValeraRepository : IValeraRepository
{
    private AppDbContext _context;

    public ValeraRepository (AppDbContext context) => _context = context;

    public Valera? GetById(int id) {
        return _context.Marginals.Find(id);
    }

    public void Add(Valera valera) =>
        _context.Marginals.Add(valera);
    

    public void Update(Valera valera) =>
        _context.Marginals.Update(valera);

    public bool Delete(int id)
    {
        var valera = _context.Marginals.Find(id);

        if (valera is null)
            return false;

        _context.Marginals.Remove(valera);
        return true;
    }

    public bool SaveChanges()
    {
        try
        {
            _context.SaveChanges();
            return true;
        }
        catch (DbUpdateException)
        {
            return false;
        }
    }
}
