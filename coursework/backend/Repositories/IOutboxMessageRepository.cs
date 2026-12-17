using backend.Models;

namespace backend.Repositories;

public interface IOutboxMessageRepository
{
    Task AddMessagesAsync(IReadOnlyCollection<OutboxMessage> messages, CancellationToken ct);

    Task HandleNewMessagesAsync(
        Func<List<OutboxMessage>, CancellationToken, Task> handler,
        int batchSize,
        int maxAttempts,
        CancellationToken ct);

    Task<int> DeleteMessageAsync(TimeSpan retention, CancellationToken ct);
}
