using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using web_dotnet.Authorization;
using web_dotnet.Data;
using web_dotnet.DTOs;
using web_dotnet.Models;
using web_dotnet.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddProblemDetails();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header
    });

    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("Bearer", document)] = []
    });
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Valera",
        Version = "v1.1.0"
    });
});
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("ConnectDB")));

builder.Services.AddKeyedScoped<IValeraService, ValeraServiceAdmin>("valeraServiceAdmin");
builder.Services.AddKeyedScoped<IValeraService, ValeraServiceUser>("valeraServiceUser");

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

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();

var jwtSection = builder.Configuration.GetSection("Jwt");
var jwtOptions = jwtSection.Get<JwtOptions>() ?? new JwtOptions();

builder.Services.Configure<JwtOptions>(jwtSection);

builder.Services.AddAuthorizationBuilder()
    .SetFallbackPolicy(new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser()
        .Build());
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtOptions.Issuer,

            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero,

            ValidateAudience = true,
            ValidAudience = jwtOptions.Audience,

            ValidateIssuerSigningKey = true,
            IssuerSigningKey = jwtOptions.GetSymmetricSecurityKey()
        };
    });

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy(AppPolicies.CanAllActionsWithValeras, policy => 
        policy.Requirements.Add(new AllActWithValerasRequirement()));
});
builder.Services.AddScoped<IAuthorizationHandler, AdminHandler>();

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
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
