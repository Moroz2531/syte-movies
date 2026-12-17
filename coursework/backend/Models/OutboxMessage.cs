namespace backend.Models;

public class OutboxMessage
{
    public const string DeleteFileType = "file.delete";

    private OutboxMessage() { }

    private OutboxMessage(string type, string payload, DateTime occurredOnUtc)
    {
        Type = type;
        Payload = payload;
        OccurredOnUtc = occurredOnUtc;
    }

    public int Id { get; private set; }

    public string Type { get; private set; } = string.Empty;

    public string Payload { get; private set; } = string.Empty;

    public DateTime OccurredOnUtc { get; private set; } = DateTime.UtcNow;

    public DateTime? ProcessedOnUtc { get; private set; }

    public int Attempts { get; private set; }

    public string? Error { get; private set; }

    public static OutboxMessage DeleteFile(string objectName) =>
        new(DeleteFileType, objectName, DateTime.UtcNow);

    public static IReadOnlyCollection<OutboxMessage> DeleteFiles(IEnumerable<string?> objectNames) =>
        [.. objectNames
            .Where(objectName => !string.IsNullOrWhiteSpace(objectName))
            .Select(objectName => objectName!)
            .Distinct()
            .Select(DeleteFile)];

    public void MarkProcessed()
    {
        ProcessedOnUtc = DateTime.UtcNow;
        Error = null;
    }

    public void MarkFailed(string error)
    {
        Attempts++;
        Error = error;
    }
}
