using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.DTOs.Authentication
{
    public class RegisterDto
    {
        public string FristName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public UserRole Role { get; set; } 
    }
}
