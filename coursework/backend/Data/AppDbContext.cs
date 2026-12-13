using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options), IUnitOfWork
{
    public DbSet<Serial> Serials { get; set; }
    public DbSet<Season> Seasons { get; set; }
    public DbSet<Movie> Movies { get; set; }
    public DbSet<Episode> Episodes { get; set; }
    public DbSet<OutboxMessage> OutboxMessages { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<OutboxMessage>(message =>
        {
            message.HasKey(m => m.Id);
            message.Property(m => m.Type).HasMaxLength(100).IsRequired();
            message.Property(m => m.Payload).IsRequired();
            message.Property(m => m.Error).HasMaxLength(2000);
            message.HasIndex(m => new { m.ProcessedOnUtc, m.OccurredOnUtc });
        });

        modelBuilder.Entity<Season>()
            .HasOne(season => season.Serial)
            .WithMany(serial => serial.Seasons)
            .HasForeignKey(season => season.SerialId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Episode>()
            .HasOne(episode => episode.Season)
            .WithMany(season => season.Episodes)
            .HasForeignKey(episode => episode.SeasonId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
