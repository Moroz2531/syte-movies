using Microsoft.AspNetCore.Authorization;
using web_dotnet.DTOs;

public class AdminHandler : AuthorizationHandler<AllActWithValerasRequirement>
{
    // переопределение виртуального метода AuthorizationHandler
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        AllActWithValerasRequirement requirement)
    {
        if (context.User.IsInRole("Admin"))
        {
            context.Succeed(requirement);
        }
        return Task.CompletedTask;
    }
}
