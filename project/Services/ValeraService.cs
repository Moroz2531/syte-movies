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

    public OpResult<int> Create(Valera valera)
    {
        if (string.IsNullOrEmpty(valera.Name))
            return OpResult<int>.Forbidden();

        _rep.Add(valera);
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();
        return OpResult<int>.Ok(valera.Id);
    }

    private bool IsWorkValid(Valera valera) =>
        !(valera.Tire >= 10 | valera.Mana >= 50);

    private bool IsMeditateValid(Valera valera) =>
        !(valera.Tire > 80 | valera.Cheerful > 8);

    private bool IsDrinkAndWatchSerialValid(Valera valera) =>
        !(valera.Cheerful < -5 | valera.Mana > 70 |
        valera.Tire > 80 | valera.Health < 30 | valera.Money < 20);

    private bool IsGoBarValid(Valera valera) =>
        !(valera.Mana > 30 | valera.Tire > 75 |
        valera.Health < 35 | valera.Money < 100);

    private bool IsDrinkWithMarginalsValid(Valera valera) =>
        !(valera.Health < 70 | valera.Mana > 30 | valera.Tire > 75 |
        valera.Money < 50);

    private bool IsSingInMetroValid(Valera valera) =>
        !(valera.Mana > 80 | valera.Tire > 70);

    public OpResult<int> Work(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.Work(), IsWorkValid);

    public OpResult<int> Meditate(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.Meditate(), IsMeditateValid);

    public OpResult<int> DrinkAndWatchSerial(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.DrinkAndWatchSerial(), IsDrinkAndWatchSerialValid);

    public OpResult<int> GoBar(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.GoBar(), IsGoBarValid);

    public OpResult<int> DrinkWithMarginals(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.DrinkWithMarginals(), IsDrinkWithMarginalsValid);

    public OpResult<int> SingInMetro(UpdateValeraRequest req) =>
        Update(req, (valera) => valera.SingInMetro(), IsSingInMetroValid);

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
