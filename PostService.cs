using Backend.Data;
using Backend.Models;
using Backend.Dtos;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class PostService : IPostService
    {
        private readonly AppDbContext _db;
        public PostService(AppDbContext db) { _db = db; }

        public async Task<IEnumerable<Post>> GetAllAsync() =>
            await _db.Posts.OrderByDescending(p => p.CreatedAt).AsNoTracking().ToListAsync();

        public async Task<Post?> GetByIdAsync(int id) =>
            await _db.Posts.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);

        public async Task<Post> CreateAsync(CreatePostDto dto)
        {
            var entity = new Post
            {
                Title = dto.Title.Trim(),
                Slug = Slugify(dto.Title),
                Content = dto.Content.Trim(),
                Published = dto.Published,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };
            _db.Posts.Add(entity);
            await _db.SaveChangesAsync();
            return entity;
        }

        public async Task<Post?> UpdateAsync(int id, UpdatePostDto dto)
        {
            var entity = await _db.Posts.FindAsync(id);
            if (entity is null) return null;
            entity.Title = dto.Title.Trim();
            entity.Slug = Slugify(entity.Title);
            entity.Content = dto.Content.Trim();
            entity.Published = dto.Published;
            entity.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return entity;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var entity = await _db.Posts.FindAsync(id);
            if (entity is null) return false;
            _db.Posts.Remove(entity);
            await _db.SaveChangesAsync();
            return true;
        }

        private static string Slugify(string input)
        {
            var slug = new string(input.ToLowerInvariant()
                .Where(c => char.IsLetterOrDigit(c) || char.IsWhiteSpace(c) || c=='-').ToArray());
            return string.Join("-", slug.Split(' ', StringSplitOptions.RemoveEmptyEntries));
        }
    }
}