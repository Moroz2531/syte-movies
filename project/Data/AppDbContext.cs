using Microsoft.EntityFrameworkCore;
using web_dotnet.Models;

namespace web_dotnet.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Valera> Marginals { get; set; }
}
