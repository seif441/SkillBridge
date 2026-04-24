//using SkillBridge.Domain.Interfaces.IRepository;
//using SkillBridge.Domain.Models;
//using SkillBridge.Data;
//using Microsoft.EntityFrameworkCore;
//using System.Threading.Tasks;

//namespace SkillBridge.Repositories
//{
//    public class UserRepository : IUserRepository
//    {
//        private readonly AppDbContext _db;
//        public UserRepository(AppDbContext db)
//        {
//            _db = db;
//        }
//        public async Task AddUserAsync(User user)
//        {
//            await _db.Users.AddAsync(user);
//            await _db.SaveChangesAsync();
//        }
//        public async Task UpdateUserAsync(User user)
//        {
//            _db.Users.Update(user);
//            await _db.SaveChangesAsync();
//        }
//        public async Task<User?> GetByEmailAsync(string email)
//        {
//            return await _db.Users
//                .FirstOrDefaultAsync(u => u.Email == email);
//        }
//        public async Task<bool> ExistsAsync(string email)
//        {
//            return await _db.Users
//                .AnyAsync(u => u.Email == email);
//        }
//    }
//}
