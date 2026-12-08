using Microsoft.EntityFrameworkCore;
using web_dotnet.Models;

namespace web_dotnet.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Valera> Marginals { get; set; }
    public DbSet<User> Users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(e =>
        {
            e.Property(u => u.Email).IsRequired();
            e.Property(u => u.Username).IsRequired();
            e.Property(u => u.Password).IsRequired();

            e.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<Valera>(e =>
        {
            e.HasOne(v => v.User)
             .WithMany(u => u.Marginals)
             .HasForeignKey(v => v.UserId)
             .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
