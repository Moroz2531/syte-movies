using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public interface IValeraService
{
    OpResult<Valera> GetById(int id);
    OpResult<List<Valera>> GetAll();
    OpResult<int> DefaultCreate();
    OpResult<int> Update(UpdateValeraRequest req);
    OpResult<int> Delete(int id);
}
