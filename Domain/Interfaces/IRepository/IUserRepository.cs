using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.ActionConstraints;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IRepository
{
    public interface IUserRepository
    {
        Task AddUserAsync(User user);
        Task UpdateUserAsync(User user);
        Task<User> GetByEmailAsync(string email);
        Task<bool> ExistsAsync(string Email);
    }
}
