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

    public OpResult<int> Update(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();


        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> Work(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        if (valera.Tire >= 10 || valera.Mana >= 50)
            return OpResult<int>.Forbidden();

        valera.Work();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> Meditate(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        valera.Meditate();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> DrinkAndWatchSerial(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        valera.DrinkAndWatchSerial();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> GoBar(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        valera.GoBar();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> DrinkWithMarginals(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        valera.DrinkWithMarginals();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public OpResult<int> SingInMetro(UpdateValeraRequest req)
    {
        var valera = _rep.GetById(req.id);

        if (valera is null)
            return OpResult<int>.NotFound();

        valera.SingInMetro();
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
