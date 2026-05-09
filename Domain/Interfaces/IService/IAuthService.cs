using System.Threading.Tasks;
using SkillBridge.Domain.DTOs.Auth;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IAuthService
    {
        Task<bool> UserExists(string email);
        Task<AuthResponseDto> RegisterProvider(RegisterServiceProviderDto dto);
        Task<AuthResponseDto> RegisterClient(RegisterDto dto);
        Task<AuthResponseDto> Login(LoginDto dto);
    }
}
