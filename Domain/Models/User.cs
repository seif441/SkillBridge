using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.Models
{
    public class User 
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
        public string Password { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }

        public UserRole Role { get; set; }
        public Admin? Admin { get; set; }
        public Service_Provider? ServiceProvider { get; set; }
        public Client? Client { get; set; }
    }
}
