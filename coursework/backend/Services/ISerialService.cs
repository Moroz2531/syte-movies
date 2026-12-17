using backend.DTOs;
using backend.Models;

namespace backend.Services;

public interface ISerialService
{
    Task<List<SerialGetAllResponse>> GetAllAsync(CancellationToken ct);

    Task<Result<SerialGetOneResponse>> GetByIdAsync(int id, CancellationToken ct);

    Task CreateSerial(CreateSerialRequest req, CancellationToken ct);

    Task<Result<bool>> UpdateSerial(int id, UpdateInfoSerialRequest req, CancellationToken ct);

    Task DeleteSerial(int id, CancellationToken ct);
}
