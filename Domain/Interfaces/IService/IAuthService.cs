using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.DTOs.Auth;
using System.Threading.Tasks;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IAuthService
    {
        Task<bool> UserExists(string email);
        Task<AuthResponseDto> RegisterProvider(ServiceProviderRegisterDTO dto);
        Task<AuthResponseDto> RegisterClient(RegisterDto dto);
        Task<AuthResponseDto> Login(LoginDto dto);
    }
}
