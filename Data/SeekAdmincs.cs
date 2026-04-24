//using System;
//using Microsoft.AspNetCore.Identity;
//using Microsoft.EntityFrameworkCore;
//using Microsoft.EntityFrameworkCore.Metadata.Builders;
//using SkillBridge.Domain.Models;
//using SkillBridge.Domain.Enums;

//namespace SkillBridge.Data.Configurations
//{
//    public class SeekAdmin : IEntityTypeConfiguration<User>
//    {
//        public void Configure(EntityTypeBuilder<User> builder)
//        {
//            string adminId = "b74ddd14-6340-4840-95c2-db12554843e5";

//            var adminUser = new User
//            {
//                Id = adminId,
//                UserName = "admin@skillbridge",
//                NormalizedUserName = "ADMIN@SKILLBRIDGE",
//                Email = "admin@skillbridge.com",
//                NormalizedEmail = "ADMIN@SKILLBRIDGE.COM",
//                EmailConfirmed = true,
//                Role = UserRole.Admin,

//                // PRO TIP: Hardcode these stamps! Do NOT use Guid.NewGuid() here, 
//                // otherwise EF Core will generate a new migration every time you compile.
//                SecurityStamp = "fdbce7df-441f-49b0-9a25-8ba94dd3dc07",
//                ConcurrencyStamp = "6b4ed982-fdbb-4375-8025-2b44919ba598",

//                CreatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc),
//                UpdatedAt = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc)
//            };

//            // Hash the password
//            var passwordHasher = new PasswordHasher<User>();
//            adminUser.PasswordHash = passwordHasher.HashPassword(adminUser, "SuperSecretPassword123!");

//            // Seed the data
//            builder.HasData(adminUser);
//        }
//    }
//}