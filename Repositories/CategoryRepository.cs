using SkillBridge.Data;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;
using Microsoft.EntityFrameworkCore;
namespace SkillBridge.Repositories
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly AppDbContext _db;
        public CategoryRepository(AppDbContext db)
        {
            _db = db;
        }
        public async Task AddCategoryAsync(Category cat)
        {
            await _db.Categories.AddAsync(cat);
            await _db.SaveChangesAsync();
        }

        public async Task DeleteCategoryAsync(int id)
        {
            var category = await GetCategoryByIdAsync(id);
            if (category != null)
            {
                _db.Categories.Remove(category);
                await _db.SaveChangesAsync();
            }
        }

        public async Task<List<Category>> GetAllAsync()
        {
            return await _db.Categories.ToListAsync();
        }

        public async Task<Category?> GetCategoryByIdAsync(int id)
        {
            return await _db.Categories.FindAsync(id); ;

        }

        public async Task UpdateCategoryAsync(Category cat)
        {
            _db.Categories.Update(cat);
            await _db.SaveChangesAsync();
        }

        public async Task<List<Category>> GetAllWithServicesAsync()
        {
            return await _db.Categories
                .Include(c => c.Services)
                .ToListAsync();
        }

        public async Task<Category?> GetByIdWithServicesAsync(int id)
        {
            return await _db.Categories
                .Include(c => c.Services)
                .FirstOrDefaultAsync(c => c.CategoryId == id);
        }

    }
}

