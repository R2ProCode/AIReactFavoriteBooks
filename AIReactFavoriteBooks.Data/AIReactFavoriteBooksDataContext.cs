using Microsoft.EntityFrameworkCore;

namespace AIReactFavoriteBooks.Data;

public class AIReactFavoriteBooksDataContext : DbContext
{
    public DbSet<AppUser> AppUsers => Set<AppUser>();
    public DbSet<FavoriteBook> FavoriteBooks => Set<FavoriteBook>();
    private readonly string _connectionString;

    public AIReactFavoriteBooksDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AppUser>().HasIndex(u => u.NormalizedEmail).IsUnique();
        modelBuilder.Entity<FavoriteBook>().HasIndex(b => new { b.AppUserId, b.OpenLibraryId }).IsUnique();
        modelBuilder.Entity<FavoriteBook>().HasOne<AppUser>().WithMany().HasForeignKey(b => b.AppUserId);
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
