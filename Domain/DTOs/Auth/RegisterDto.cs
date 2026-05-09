using SkillBridge.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs.Auth
{
    public class RegisterDto
    {
        [Required]
        public string Name { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        [MinLength(8)]
        public string password { get; set; }
        [Required]
        [Compare("password")]
        public string ConfirmPassword {  get; set; }
        [Required]
        public UserRole Role { get; set; }
    }
}
