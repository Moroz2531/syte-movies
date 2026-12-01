using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;
using web_dotnet.Data;
using web_dotnet.Models;
using web_dotnet.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Valera",
        Version = "v1.0.0"
    });
});
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("ConnectDB")));

builder.Services.AddScoped<IValeraService, ValeraService>();
builder.Services.AddScoped<IValeraRepository, ValeraRepository>();

builder.Services.AddScoped<IAuthRepository, AuthRepository>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins(Environment.GetEnvironmentVariable("URL_FRONTEND") ?? "http://127.0.0.1:5092")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseExceptionHandler();

app.UseRouting();
app.UseCors("AllowReactApp");

app.UseSwagger();
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/v1/swagger.json", "Valera API v1.0.0");
    options.RoutePrefix = string.Empty;
});

//app.UseHttpsRedirection();
app.MapControllers();
app.Run();
