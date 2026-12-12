using System.Transactions;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class OutboxMessageRepository(AppDbContext context) : IOutboxMessageRepository
{
    public async Task AddMessageAsync(OutboxMessage message, CancellationToken ct)
    {
        await context.OutboxMessages.AddAsync(message, ct);
    }

    public async Task HandleNewMessagesAsync(Action<List<OutboxMessage>, CancellationToken> handler, CancellationToken ct)
    {
        await using var transaction = await context.Database.BeginTransactionAsync(ct);

        try
        {
            var messages = await context.OutboxMessages
                .Where(x => x.ProcessedOnUtc == null)
                .OrderBy(x => x.OccurredOnUtc)
                .Take(10)
                .ForUpdateSkipLocked()
                .ToListAsync(ct);

            handler(messages, ct);

            await context.SaveChangesAsync(ct);
            await transaction.CommitAsync(ct);
        }
        catch
        {
            await transaction.RollbackAsync(ct);
            throw;
        }
    }

    public async Task<int> DeleteMessageAsync(TimeSpan ts, CancellationToken ct)
    {
        return await context.OutboxMessages
            .Where(m => m.ProcessedOnUtc != null && DateTime.UtcNow - m.ProcessedOnUtc >= ts)
            .ExecuteDeleteAsync(ct);
    }
}
