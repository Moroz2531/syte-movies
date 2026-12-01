using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace web_dotnet.Exceptions;

public sealed class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger)
    {
        _logger = logger;
    }

    // метод интерфейса IExceptionHandler
    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        var traceId = httpContext.TraceIdentifier;

        _logger.LogError(
            exception,
            "Unhandled exception. TraceId={TraceId}, Path={Path}, Method={Method}",
            traceId,
            httpContext.Request.Path,
            httpContext.Request.Method
        );

        var (statusCode, title, detail) = Map(exception);

        var problem = new ProblemDetails
        {
            Type = $"https://httpstatuses.io/{statusCode}",
            Title = title,
            Status = statusCode,
            Detail = detail,
            Instance = httpContext.Request.Path
        };

        problem.Extensions["traceid"] = traceId;

        httpContext.Response.StatusCode = statusCode;
        await httpContext.Response.WriteAsJsonAsync(
            problem,
            options: null,
            contentType: "application/problem+json",
            cancellationToken: cancellationToken
        );
        return true;
    }

    private static (int Status, string Title, string Detail) Map(Exception ex) => ex switch
    {
        DbUpdateException => (
            StatusCodes.Status409Conflict,
            "Conflict",
            "Не удалось сохранить данные из-за конфликта."),

        OperationCanceledException => (
            StatusCodes.Status499ClientClosedRequest,
            "Client Closed Request",
            "Запрос был отменён."),

        ArgumentException or ArgumentNullException => (
            StatusCodes.Status400BadRequest,
            "Bad Request",
            "Некорректные параметры запроса."),

        _ => (
            StatusCodes.Status500InternalServerError,
            "Internal Server Error",
            "Произошла непредвиденная ошибка. Попробуйте позже.")
    };
}
