using SkillBridge.Domain.DTOs;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface ICategoryService
    {
        Task<List<CategoryDto>> GetAllAsync();
        Task<CategoryDto?> GetByIdAsync(int id);
        Task CreateAsync(CategoryDto dto);
        Task UpdateAsync(int id, CategoryDto dto);
        Task DeleteAsync(int id);
        Task<List<CategoryWithServicesDto>> GetAllWithServicesAsync();
        Task<CategoryWithServicesDto?> GetByIdWithServicesAsync(int id);
    }
}
