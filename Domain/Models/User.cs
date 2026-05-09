using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.Models
{
    public abstract class User 
    {
        [Key]
        public int ID { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public string Email { get; set; }
        public byte[] PasswordHash { get; set; }
        public byte[] PasswordSalt { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public UserRole Role { get; set; }
        
    }
}
