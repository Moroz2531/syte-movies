using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public abstract class BaseValeraService : IValeraService
{
    protected readonly IValeraRepository _rep;
    protected readonly ICurrentUserService _curUser;

    protected BaseValeraService(IValeraRepository rep, ICurrentUserService curUser) 
    {
        _rep = rep;
        _curUser = curUser;
    }

    public OpResult<int> Create(CreateRequest req)
    {
        if (string.IsNullOrEmpty(req.Name))
            return OpResult<int>.Forbidden();

        var valera = new Valera(req.Name, req.Health, req.Mana, req.Tire, req.Cheerful, req.Money);
        valera.UserId = _curUser.GetUserId();

        _rep.Add(valera);
        _rep.SaveChanges();

        return OpResult<int>.Ok(valera.Id);
    }

    protected static bool IsWorkValid(Valera valera) =>
        !(valera.Tire >= 10 | valera.Mana >= 50);

    protected static bool IsMeditateValid(Valera valera) =>
        !(valera.Tire > 80 | valera.Cheerful > 8);

    protected static bool IsDrinkAndWatchSerialValid(Valera valera) =>
        !(valera.Cheerful < -5 | valera.Mana > 70 |
        valera.Tire > 80 | valera.Health < 30 | valera.Money < 20);

    protected static bool IsGoBarValid(Valera valera) =>
        !(valera.Mana > 30 | valera.Tire > 75 |
        valera.Health < 35 | valera.Money < 100);

    protected static bool IsDrinkWithMarginalsValid(Valera valera) =>
        !(valera.Health < 70 | valera.Mana > 30 | valera.Tire > 75 |
        valera.Money < 50);

    protected static bool IsSingInMetroValid(Valera valera) =>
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

    protected abstract OpResult<int> Update (UpdateValeraRequest req, Action<Valera> action, Func<Valera, bool>? cond = null);

    public abstract OpResult<Valera> GetById(int id);
    public abstract OpResult<List<Valera>> GetAll();
    public abstract OpResult<int> Delete(int id);
}
