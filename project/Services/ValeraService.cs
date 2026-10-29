using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public class ValeraService : IValeraService
{
    readonly IValeraRepository _rep;

    public ValeraService(IValeraRepository rep) => _rep = rep;

    public OpResult<Valera> GetById(int id)
    {
        var valera = _rep.GetById(id);

        if (valera is null)
            return OpResult<Valera>.NotFound();
        return OpResult<Valera>.Ok(valera);
    }

    public OpResult<List<Valera>> GetAll()
    {
        return OpResult<List<Valera>>.Ok(_rep.GetAll());
    }

    public OpResult<int> Create()
    {
        Valera valera = new();

        _rep.Add(valera);
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();
        return OpResult<int>.Ok(valera.Id);
    }

    public OpResult<int> Create(Valera valera)
    {
        _rep.Add(valera);
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();
        return OpResult<int>.Ok(valera.Id);
    }

    private bool IsWorkValid(Valera valera) =>
        valera.Tire >= 10 || valera.Mana >= 50;

    public OpResult<int> Work(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.Work(), IsWorkValid);

    public OpResult<int> Meditate(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.Meditate());

    public OpResult<int> DrinkAndWatchSerial(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.DrinkAndWatchSerial());

    public OpResult<int> GoBar(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.GoBar());

    public OpResult<int> DrinkWithMarginals(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.DrinkWithMarginals());

    public OpResult<int> SingInMetro(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.SingInMetro());

    public OpResult<int> Sleep(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.Sleep());

    private OpResult<int> Update (UpdateValeraRequest req, Action<Valera> action, Func<Valera, bool>? cond = null)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        if (!(cond?.Invoke(valera) ?? true))
            return OpResult<int>.Forbidden();

        action.Invoke(valera);
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> Delete(int id)
    {
        if (_rep.Delete(id) == false)
            return OpResult<int>.NotFound();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();
        return OpResult<int>.Ok(0);
    }
}
