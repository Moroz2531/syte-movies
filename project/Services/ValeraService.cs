using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public class ValeraService : IValeraService
{
    IValeraRepository _rep;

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

    public OpResult<int> DefaultCreate()
    {
        Valera valera = new();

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

        switch (req.act)
        {
            case ValeraAct.Work:
                if (valera.Mana < 50 && valera.Tire < 10)
                    valera.Work();
                else
                    return OpResult<int>.Error();
                break;
            case ValeraAct.Meditate:
                valera.Meditate();
                break;
            case ValeraAct.DrinkAndWatchSerial:
                valera.DrinkAndWatchSerial();
                break;
            case ValeraAct.GoBar:
                valera.GoBar();
                break;
            case ValeraAct.SingInMetro:
                valera.SingInMetro();
                break;
            case ValeraAct.DrinkWithMarginals:
                valera.DrinkWithMarginals();
                break;
            case ValeraAct.Sleep:
                valera.Sleep();
                break;
        }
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
