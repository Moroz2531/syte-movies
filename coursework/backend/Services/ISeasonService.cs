using backend.DTOs;

namespace backend.Services;

public interface ISeasonService
{
    Task<Result<SeasonGetOneResponse>> GetByIdAsync(int id, CancellationToken ct);

    Task<Result<int>> CreateSeasonAsync(CreateSeasonRequest req, CancellationToken ct);

    Task<Result<bool>> UpdateSeasonAsync(int id, UpdateInfoSeasonRequest req, CancellationToken ct);

    Task DeleteSeasonAsync(int id, CancellationToken ct);
}
