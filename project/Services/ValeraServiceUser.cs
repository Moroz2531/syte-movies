using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public class ValeraServiceUser : BaseValeraService
{
    private readonly ICurrentUserService _curUser;

    public ValeraServiceUser(IValeraRepository rep, ICurrentUserService curUser) : base(rep)
    {
        _curUser = curUser;
    }

    public override OpResult<Valera> GetById(int id)
    {
        var valera = _rep.GetById(id);

        if (valera is null)
            return OpResult<Valera>.NotFound();
        if (valera.UserId != _curUser.GetUserId())
            return OpResult<Valera>.Error();

        return OpResult<Valera>.Ok(valera);
    }

    public override OpResult<List<Valera>> GetAll()
    {
        return OpResult<List<Valera>>.Ok(_rep.GetAll(_curUser.GetUserId()));
    }

    protected override OpResult<int> Update(UpdateValeraRequest req, Action<Valera> action, Func<Valera, bool>? cond = null)
    {
        var result = GetById(req.Id);

        if (result.Status != OpStatus.Ok)
            return OpResult<int>.Error();

        if (!(cond?.Invoke(result.Value!) ?? true))
            return OpResult<int>.Forbidden();

        action.Invoke(result.Value!);
        _rep.SaveChanges();

        return OpResult<int>.Ok(0);
    }

    public override OpResult<int> Delete(int id)
    {
        var result = GetById(id);

        if (result.Status != OpStatus.Ok)
            return OpResult<int>.Error();

        if (_rep.Delete(id) == false)
            return OpResult<int>.NotFound();
        _rep.SaveChanges();
        
        return OpResult<int>.Ok(0);
    }
}
