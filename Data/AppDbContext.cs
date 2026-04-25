using Microsoft.EntityFrameworkCore;
using SkillBridge.Domain.Models;
using SkillBridge.Domain.Enums;

namespace SkillBridge.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            
        }
        public DbSet<User> Users { get; set; }
        public DbSet<Admin> Admins { get; set; }
        public DbSet<Service_Provider> ServiceProviders { get; set; }
        public DbSet<Client> Clients { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<Rating> Ratings { get; set; }
        public DbSet<Message> Messages { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(e => e.Email, "UQ_Users_Email").IsUnique();
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.FirstName).HasMaxLength(25);
                entity.Property(e => e.LastName).HasMaxLength(25);
                entity.Property(e => e.Fullname).HasMaxLength(50)
                .HasComputedColumnSql("[FirstName] + ' ' + [LastName]", stored: true);
                entity.Property(e => e.Password).HasMaxLength(512);
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(getutcdate())");
                entity.HasOne(u => u.Client)
                .WithOne(c => c.user)
                .HasForeignKey<Client>(c => c.Id);
                entity.HasOne(u => u.Admin)
                .WithOne(a => a.user)
                .HasForeignKey<Admin>(a => a.Id);
                entity.HasOne(u => u.ServiceProvider)
                .WithOne(sp => sp.user)
                .HasForeignKey<Service_Provider>(sp => sp.Id);
                var adminUser = new User
                {
                    Id = 1,
                    FirstName = "Admin",
                    LastName = "User",
                    Email = "Admin@SkillBridge.com",
                    Password = "AQAAAAIAAYagAAAAEKjDOX/erJ1SZuCURJS6eLh7XJ0U0DqLWu8tx/K7wRxypAUdt+jg2DaIPLNpGqFYag==",
                    Role = UserRole.Admin
                };

                entity.HasData(adminUser);

            });


            modelBuilder.Entity<Admin>(entity =>
            {
                entity.Property(e => e.Id).ValueGeneratedNever();
                entity.HasData(new Admin { Id = 1 });
            });

            modelBuilder.Entity<Service_Provider>(entity =>
            {
                entity.Property(e => e.Id).ValueGeneratedNever();
                entity.Property(e => e.Bio).HasMaxLength(1000);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.PortfolioUrl).HasMaxLength(500);
                entity.Property(e => e.TotalEarnings).HasColumnType("decimal(18, 2)");
                entity.Property(e => e.Status)
                    .HasConversion<string>()
                    .HasMaxLength(20)
                    .HasDefaultValue(SPStatus.Pending);
            });

            modelBuilder.Entity<Client>(entity => {
                entity.Property(e => e.Id).ValueGeneratedNever();
            });

            modelBuilder.Entity<Category>(entity =>
            {
                entity.Property(e => e.Name).HasMaxLength(25);
                entity.Property(e => e.Slug).HasMaxLength(50);
                entity.Property(e => e.IconUrl).HasMaxLength(500);
                entity.HasIndex(e => e.Slug).IsUnique();
            });

            modelBuilder.Entity<Service>(entity =>
            {
                entity.HasIndex(e => new { e.CategoryId, e.Status, e.Price }, "IX_Services_Category");

                entity.HasIndex(e => new { e.ServiceProviderId, e.Status }, "IX_Services_Provider");

                entity.Property(e => e.Title).HasMaxLength(100);
                entity.Property(e => e.Description).HasMaxLength(2000);
                entity.Property(e => e.Price).HasColumnType("decimal(18, 2)");
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("(getutcdate())");
                entity.HasOne(s => s.ServiceProvider)
                    .WithMany(sp => sp.Services)
                    .HasForeignKey(s => s.ServiceProviderId)
                    .OnDelete(DeleteBehavior.Cascade);
                entity.HasOne(s => s.Category)
                    .WithMany(c => c.Services)
                    .HasForeignKey(s => s.CategoryId)
                    .OnDelete(DeleteBehavior.SetNull);
                entity.Property(e => e.Status)
                    .HasConversion<string>()
                    .HasMaxLength(20)
                    .HasDefaultValue(ServiceStatus.Pending);
            });

            modelBuilder.Entity<Message>(entity =>
            {
                entity.Property(e => e.Content).HasMaxLength(2000);
                entity.Property(e => e.ImageUrl).HasMaxLength(500);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.HasOne(m => m.Sender)
                    .WithMany()
                    .HasForeignKey(m => m.SenderId)
                    .OnDelete(DeleteBehavior.Restrict);
                entity.HasOne(m => m.Reciever)
                    .WithMany()
                    .HasForeignKey(m => m.RecieverId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            modelBuilder.Entity<Order>(entity =>
            {
                entity.HasIndex(e => new { e.ClientId, e.Status }, "IX_Orders_Client");

                entity.HasIndex(e => new { e.ServiceId, e.Status }, "IX_Orders_Service");

                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.Property(e => e.Status)
                    .HasConversion<string>()
                    .HasMaxLength(20)
                    .HasDefaultValue(OrderStatus.Pending);

                entity.HasOne(d => d.Client).WithMany(p => p.Orders)
                    .HasForeignKey(d => d.ClientId)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK_Orders_Client");

                entity.HasOne(d => d.Service).WithMany(p => p.Orders)
                    .HasForeignKey(d => d.ServiceId)
                    .OnDelete(DeleteBehavior.ClientSetNull)
                    .HasConstraintName("FK_Orders_Service");
            });

            modelBuilder.Entity<Rating>(entity =>
            {
                entity.HasIndex(e => e.OrderId, "IX_Ratings_Order");

                entity.HasIndex(e => e.OrderId, "UQ_Ratings_Order").IsUnique();

                entity.Property(e => e.Score).IsRequired();
                entity.Property(e => e.Comment).HasMaxLength(2000);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("(getutcdate())");
                entity.HasOne(d => d.Order).WithOne(p => p.Rating)
                      .HasForeignKey<Rating>(d => d.OrderId)
                      .OnDelete(DeleteBehavior.ClientSetNull)
                      .HasConstraintName("FK_Ratings_Order");
            });

        }

    }
}
