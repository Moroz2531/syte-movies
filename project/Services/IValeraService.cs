using web_dotnet.DTOs;
using web_dotnet.Models;

namespace web_dotnet.Services;

public interface IValeraService
{
    OpResult<Valera> GetById(int id);
    OpResult<List<Valera>> GetAll();
    OpResult<int> Create();
    OpResult<int> Create(Valera valera);
    OpResult<int> Work(UpdateValeraRequest req);
    OpResult<int> Meditate(UpdateValeraRequest req);
    OpResult<int> DrinkAndWatchSerial(UpdateValeraRequest req);
    OpResult<int> DrinkWithMarginals(UpdateValeraRequest req);
    OpResult<int> GoBar(UpdateValeraRequest req);
    OpResult<int> SingInMetro(UpdateValeraRequest req);
    OpResult<int> Sleep(UpdateValeraRequest req);
    OpResult<int> Delete(int id);
}
