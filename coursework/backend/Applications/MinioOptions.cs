namespace backend.Applications;

public class MinioOptions
{
    public const string SectionName = "MinioOptions";

    public string Endpoint { get; private set; } = string.Empty;
    public string AccessKey { get; private set; } = string.Empty;
    public string SecretKey { get; private set; } = string.Empty;
    public bool UseSSL { get; private set; } = false;
}
