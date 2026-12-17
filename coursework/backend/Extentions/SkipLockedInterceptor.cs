using System.Data.Common;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

public static class EfCoreLockExtensions
{
    internal const string Tag = "FOR_UPDATE_SKIP_LOCKED";

    public static IQueryable<T> ForUpdateSkipLocked<T>(this IQueryable<T> query)
    {
        return query.TagWith(Tag);
    }
}

public sealed class SkipLockedInterceptor : DbCommandInterceptor
{
    public override InterceptionResult<DbDataReader> ReaderExecuting(
        DbCommand command,
        CommandEventData eventData,
        InterceptionResult<DbDataReader> result)
    {
        AppendLock(command);
        return result;
    }

    public override ValueTask<InterceptionResult<DbDataReader>> ReaderExecutingAsync(
        DbCommand command,
        CommandEventData eventData,
        InterceptionResult<DbDataReader> result,
        CancellationToken cancellationToken = default)
    {
        AppendLock(command);
        return ValueTask.FromResult(result);
    }

    private static void AppendLock(DbCommand command)
    {
        if (command.CommandText.Contains(EfCoreLockExtensions.Tag, StringComparison.Ordinal))
        {
            command.CommandText = $"{command.CommandText.TrimEnd(';')}{Environment.NewLine}FOR UPDATE SKIP LOCKED;";
        }
    }
}
