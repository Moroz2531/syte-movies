public interface IValeraService
{
    OpResult<Valera> GetById(int id);
    OpResult<int> DefaultCreate();
    OpResult<int> Update(UpdateValeraRequest req);
    OpResult<int> Delete(int id);
}
