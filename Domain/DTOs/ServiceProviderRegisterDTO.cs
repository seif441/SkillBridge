using SkillBridge.Domain.DTOs.Auth;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs
{
    public class ServiceProviderRegisterDTO : RegisterDto
    {
        //Hal el service provider whowa by register lazem y7ot url e7na 3mlnha kda fe front??
   
        public string? PortfolioUrl { get; set; }
    }
}
