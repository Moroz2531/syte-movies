public class AppDbContext : DbContext
{
    public DbSet<Valera> Marginals { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer("");
    }
}
