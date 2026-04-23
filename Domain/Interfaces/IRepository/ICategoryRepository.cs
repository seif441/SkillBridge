using SkillBridge.Domain.Models;
namespace SkillBridge.Domain.Interfaces.IRepository
{
    public interface ICategoryRepository
    {
        Task AddCategoryAsync(Category cat);
        Task<Category> GetCategoryByIdAsync(int id);
        Task<List<Category>> GetAllAsync();
        Task UpdateCategoryAsync(Category cat);
        Task DeleteCategoryAsync(int id);
        Task<List<Category>> GetAllWithServicesAsync();
        Task<Category?> GetByIdWithServicesAsync(int id);
    }
}
