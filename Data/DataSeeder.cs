using Microsoft.EntityFrameworkCore;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;

namespace SkillBridge.Data
{
    public static class DataSeeder
    {
        public static async Task SeedAdminAsync(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var authRepository = scope.ServiceProvider.GetRequiredService<IAuthRepository>();

            if (await dbContext.Database.CanConnectAsync())
            {
                var adminExists = await dbContext.Admins.AnyAsync();
                if (!adminExists)
                {
                    var adminUser = new Admin
                    {
                        FirstName = "Admin",
                        LastName = "User",
                        Email = "Admin@SkillBridge.com",
                        Role = UserRole.Admin,
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    };

                    await authRepository.Register(adminUser, "Admin@123");
                }
            }
        }
    }
}
