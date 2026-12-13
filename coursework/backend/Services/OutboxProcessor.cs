using backend.Applications;
using backend.Models;
using backend.Repositories;
using Microsoft.Extensions.Options;

namespace backend.Services;

public class OutboxProcessor(
    IServiceScopeFactory scopeFactory,
    IOptions<OutboxOptions> options) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        var settings = options.Value;

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await ProcessBatchAsync(settings, stoppingToken);
            }
            catch
            {
                // БД или хранилище недоступны — повторим на следующей итерации.
            }

            try
            {
                await Task.Delay(TimeSpan.FromSeconds(Math.Max(1, settings.PollingIntervalSeconds)), stoppingToken);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }

    private async Task ProcessBatchAsync(OutboxOptions settings, CancellationToken ct)
    {
        await using var scope = scopeFactory.CreateAsyncScope();

        var outboxRepository = scope.ServiceProvider.GetRequiredService<IOutboxMessageRepository>();
        var fileStorage = scope.ServiceProvider.GetRequiredService<IFileStorageService>();

        await outboxRepository.HandleNewMessagesAsync(
            async (messages, token) =>
            {
                foreach (var message in messages)
                {
                    if (message.Type != OutboxMessage.DeleteFileType)
                    {
                        message.MarkFailed($"Unsupported outbox message type: {message.Type}");
                        continue;
                    }

                    try
                    {
                        await fileStorage.DeleteFileAsync(message.Payload, token);
                        message.MarkProcessed();
                    }
                    catch (Exception exception)
                    {
                        message.MarkFailed(exception.Message);
                    }
                }
            },
            settings.BatchSize,
            settings.MaxAttempts,
            ct);

        await outboxRepository.DeleteMessageAsync(
            TimeSpan.FromDays(Math.Max(1, settings.RetentionDays)),
            ct);
    }
}
