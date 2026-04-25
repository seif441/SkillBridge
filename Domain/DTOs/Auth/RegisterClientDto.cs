using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs.Auth
{
    public class RegisterClientDto
    {
        [Required, MaxLength(25)]
        public string FirstName { get; set; } = string.Empty;

        [Required, MaxLength(25)]
        public string LastName { get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required, MinLength(6)]
        public string Password { get; set; } = string.Empty;
    }
}
