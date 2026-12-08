namespace web_dotnet.Exceptions;

public class DuplicateEmailException : Exception
{
    public string Email { get; }

    public DuplicateEmailException(string email, Exception? inner = null)
        : base($"user with email '{email}' exist yet", inner)
    {
        Email = email;
    }
}
