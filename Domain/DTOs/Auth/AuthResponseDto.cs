using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.DTOs.Auth
{
    public class AuthResponseDto
        {
            public string Token { get; set; } = string.Empty;
            public string Email { get; set; } = string.Empty;
            public string Role { get; set; } = string.Empty;
            public string Message {  get; set; } = string.Empty;
        }
    }