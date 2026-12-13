namespace backend.Applications;

public class OutboxOptions
{
    public const string SectionName = "OutboxOptions";

    public int PollingIntervalSeconds { get; set; } = 10;

    public int BatchSize { get; set; } = 10;

    public int MaxAttempts { get; set; } = 10;

    public int RetentionDays { get; set; } = 7;
}
