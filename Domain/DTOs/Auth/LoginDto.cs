using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs.Auth
{
    public class LoginDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; } 
    }
}
