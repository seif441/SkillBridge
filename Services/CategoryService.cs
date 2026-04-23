using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Repositories;

namespace SkillBridge.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _repo;
        public CategoryService(ICategoryRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<CategoryDto>> GetAllAsync()
        {
            var cat = await _repo.GetAllAsync();
            return cat.Select(x => new CategoryDto
            {
                Name = x.Name,
                Slug = x.Slug,
                IconUrl = x.IconUrl
            }).ToList();
        }

        public async Task<CategoryDto?> GetByIdAsync(int id)
        {
            var cat = await _repo.GetCategoryByIdAsync(id);
            if (cat == null)
                return null;
            return new CategoryDto
            {
                Name = cat.Name,
                Slug = cat.Slug,
                IconUrl = cat.IconUrl
            };
        }

        public async Task CreateAsync(CategoryDto dto)
        {
            var Category = new Domain.Models.Category
            {
                Name = dto.Name,
                Slug = dto.Slug,
                IconUrl = dto.IconUrl
            };
            await _repo.AddCategoryAsync(Category);
        }

        public async Task DeleteAsync(int id)
        {
            await _repo.DeleteCategoryAsync(id);
        }

        public async Task UpdateAsync(int id, CategoryDto dto)
        {
            var category = await _repo.GetCategoryByIdAsync(id);

            if (category == null)
                throw new Exception("Category not found");

            category.Name = dto.Name;
            category.Slug = dto.Slug;
            category.IconUrl = dto.IconUrl;

            await _repo.UpdateCategoryAsync(category);
        }

        public async Task<List<CategoryWithServicesDto>> GetAllWithServicesAsync()
        {
            var categories = await _repo.GetAllWithServicesAsync();

            return categories.Select(c => new CategoryWithServicesDto
            {
                CategoryId = c.CategoryId,
                Name = c.Name,
                Slug = c.Slug,

                Services = c.Services.Select(s => new ServiceInCategoryDto
                {
                    Id = s.Id,
                    Title = s.Title,
                    Price = s.Price
                }).ToList()
            }).ToList();
        }

        public async Task<CategoryWithServicesDto?> GetByIdWithServicesAsync(int id)
        {
            var c = await _repo.GetByIdWithServicesAsync(id);

            if (c == null) return null;

            return new CategoryWithServicesDto
            {
                CategoryId = c.CategoryId,
                Name = c.Name,
                Slug = c.Slug,

                Services = c.Services.Select(s => new ServiceInCategoryDto
                {
                    Id = s.Id,
                    Title = s.Title,
                    Price = s.Price
                }).ToList()
            };

        }
    }
}
