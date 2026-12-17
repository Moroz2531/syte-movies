using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public class OutboxMessageRepository(AppDbContext context) : IOutboxMessageRepository
{
    public async Task AddMessagesAsync(IReadOnlyCollection<OutboxMessage> messages, CancellationToken ct)
    {
        if (messages.Count > 0)
            await context.OutboxMessages.AddRangeAsync(messages, ct);
    }

    public async Task HandleNewMessagesAsync(
        Func<List<OutboxMessage>, CancellationToken, Task> handler,
        int batchSize,
        int maxAttempts,
        CancellationToken ct)
    {
        await using var transaction = await context.Database.BeginTransactionAsync(ct);

        try
        {
            var messages = await context.OutboxMessages
                .Where(message => message.ProcessedOnUtc == null && message.Attempts < maxAttempts)
                .OrderBy(message => message.OccurredOnUtc)
                .Take(batchSize)
                .ForUpdateSkipLocked()
                .ToListAsync(ct);

            if (messages.Count == 0)
            {
                await transaction.CommitAsync(ct);
                return;
            }

            await handler(messages, ct);

            await context.SaveChangesAsync(ct);
            await transaction.CommitAsync(ct);
        }
        catch
        {
            await transaction.RollbackAsync(ct);
            throw;
        }
    }

    public async Task<int> DeleteMessageAsync(TimeSpan retention, CancellationToken ct)
    {
        var cutoff = DateTime.UtcNow - retention;

        return await context.OutboxMessages
            .Where(message => message.ProcessedOnUtc != null && message.ProcessedOnUtc < cutoff)
            .ExecuteDeleteAsync(ct);
    }
}
