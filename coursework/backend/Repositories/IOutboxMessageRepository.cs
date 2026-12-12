namespace backend.Data;

public interface IOutboxMessageRepository
{
    Task AddMessageAsync(OutboxMessage message, CancellationToken ct);
    Task HandleNewMessagesAsync(Action<List<OutboxMessage>, CancellationToken> handler, CancellationToken ct);
    Task<int> DeleteMessageAsync(TimeSpan ts, CancellationToken ct);
}
