using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs.Auth
{
    public class RegisterServiceProviderDto : RegisterDto
    {
        public string Bio { get; set; } = string.Empty;
        public string? PortfolioUrl { get; set; }
    }
}
