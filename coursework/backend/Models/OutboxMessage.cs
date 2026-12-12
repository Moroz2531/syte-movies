public class OutboxMessage(string payload)
{
    public int Id { get; set; }
    public string Payload { get; private set; } = payload;
    public DateTime OccurredOnUtc { get; private set; } = DateTime.UtcNow;
    public DateTime? ProcessedOnUtc { get; private set; }
    public string? Error { get; private set; }

    public void SetProcessed(string? error = null)
    {
        if (ProcessedOnUtc is not null || Error is not null)
            throw new InvalidOperationException("the message handled yet");
        ProcessedOnUtc = DateTime.UtcNow;
        Error = error;
    }
}
