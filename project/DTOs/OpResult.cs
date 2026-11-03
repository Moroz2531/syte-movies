namespace web_dotnet.DTOs;

public class OpResult<T>
{
    public bool Success { get; init; }
    public OpStatus Status { get; init; }
    public T? Value { get; init; }

    public static OpResult<T> Ok(T? value) =>
    new() { Success = true, Status = OpStatus.Ok, Value = value };

    public static OpResult<T> NotFound() =>
    new() { Success = false, Status = OpStatus.NotFound };

    public static OpResult<T> Error() =>
    new() { Success = false, Status = OpStatus.Error };

    public static OpResult<T> Forbidden() =>
    new() { Success = false, Status = OpStatus.Forbid };
}
