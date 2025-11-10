using Microsoft.EntityFrameworkCore;
using Backend.Models;

namespace Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}
        public DbSet<Post> Posts => Set<Post>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Post>()
                .Property(p => p.Title).HasMaxLength(200).IsRequired();
            modelBuilder.Entity<Post>()
                .Property(p => p.Slug).HasMaxLength(220).IsRequired();
            modelBuilder.Entity<Post>()
                .Property(p => p.Content).IsRequired();
            modelBuilder.Entity<Post>()
                .HasIndex(p => p.Slug).IsUnique();
        }
    }
}