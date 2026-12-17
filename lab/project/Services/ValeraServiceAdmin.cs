using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public class ValeraServiceAdmin : BaseValeraService
{
    public ValeraServiceAdmin(IValeraRepository rep, ICurrentUserService curUser) : base(rep, curUser) {}

    public override OpResult<Valera> GetById(int id)
    {
        var valera = _rep.GetById(id);

        if (valera is null)
            return OpResult<Valera>.NotFound();
        return OpResult<Valera>.Ok(valera);
    }

    public override OpResult<List<Valera>> GetAll()
    {
        return OpResult<List<Valera>>.Ok(_rep.GetAll());
    }

    protected override OpResult<int> Update(UpdateValeraRequest req, Action<Valera> action, Func<Valera, bool>? cond = null)
    {
        var valera = _rep.GetById(req.Id);

        if (valera is null)
            return OpResult<int>.NotFound();

        if (!(cond?.Invoke(valera) ?? true))
            return OpResult<int>.Forbidden();

        action.Invoke(valera);
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();

        return OpResult<int>.Ok(0);
    }

    public override OpResult<int> Delete(int id)
    {
        if (_rep.Delete(id) == false)
            return OpResult<int>.NotFound();
        if (_rep.SaveChanges() == false)
            return OpResult<int>.Error();
        return OpResult<int>.Ok(0);
    }
}
