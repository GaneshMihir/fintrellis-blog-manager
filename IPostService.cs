using Backend.Models;
using Backend.Dtos;

namespace Backend.Services
{
    public interface IPostService
    {
        Task<IEnumerable<Post>> GetAllAsync();
        Task<Post?> GetByIdAsync(int id);
        Task<Post> CreateAsync(CreatePostDto dto);
        Task<Post?> UpdateAsync(int id, UpdatePostDto dto);
        Task<bool> DeleteAsync(int id);
    }
}