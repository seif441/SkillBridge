using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;
using SkillBridge.Repositories;

namespace SkillBridge.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly IRepository<Category> _repo;
        public CategoryService(IRepository<Category> repo)
        {
            _repo = repo;
        }

        public async Task<List<CategoryDto>> GetAllAsync()
        {
            var cat = await _repo.GetAllAsync();
            return cat.Select(x => new CategoryDto
            {
                Id = x.CategoryId,
                Name = x.Name,
                Slug = x.Slug,
                IconUrl = x.IconUrl
            }).ToList();
        }

        public async Task<CategoryDto?> GetByIdAsync(int id)
        {
            var cat = await _repo.GetByIdAsync(id);
            if (cat == null)
                return null;
            return new CategoryDto
            {
                Id = cat.CategoryId,
                Name = cat.Name,
                Slug = cat.Slug,
                IconUrl = cat.IconUrl
            };
        }

        public async Task CreateAsync(CategoryDto dto)
        {
            var Category = new Category
            {
                Name = dto.Name,
                Slug = dto.Slug,
                IconUrl = dto.IconUrl
            };
            await _repo.AddAsync(Category);
        }

        public async Task DeleteAsync(int id)
        {
            var cat = await _repo.GetByIdAsync(id);
            if (cat == null)
                throw new Exception("Category not found");
            await _repo.DeleteAsync(cat);
        }

        public async Task UpdateAsync(int id, CategoryDto dto)
        {
            var category = await _repo.GetByIdAsync(id);

            if (category == null)
                throw new Exception("Category not found");

            category.Name = dto.Name;
            category.Slug = dto.Slug;
            category.IconUrl = dto.IconUrl;

            await _repo.UpdateAsync(category);
        }

        public async Task<List<CategoryWithServicesDto>> GetAllWithServicesAsync()
        {
            var categories = await _repo.GetAllAsyncInclude(
                null,
                c => c.Services
                );

            return categories.Select(c => new CategoryWithServicesDto
            {
                CategoryId = c.CategoryId,
                Name = c.Name,
                Slug = c.Slug,

                Services = c.Services.Select(s => new ServiceInCategoryDto
                {
                    Id = s.Id,
                    Title = s.Title,
                    Price = s.Price,
                    ImageUrl = s.ImageUrl,
                    Description = s.Description
                }).ToList()
            }).ToList();
        }

        public async Task<CategoryWithServicesDto?> GetByIdWithServicesAsync(int id)
        {
            var c = await _repo.GetOneAsyncInclude(
                c => c.CategoryId == id,
                c => c.Services
                );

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
                    Price = s.Price,
                    ImageUrl = s.ImageUrl,
                    Description = s.Description

                }).ToList()
            };

        }
    }
}
