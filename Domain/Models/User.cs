using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.Models
{
    public abstract class User 
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(25)]
        public string FirstName { get; set; } = string.Empty;

        [MaxLength(25)]
        public string LastName { get; set; } = string.Empty;
        public string Fullname {  get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        public byte[]? PasswordHash { get; set; }
        public byte[]? PasswordSalt { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }

        public UserRole Role { get; set; }
    }
}
