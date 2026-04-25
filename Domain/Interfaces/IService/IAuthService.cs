using System.Threading.Tasks;
using SkillBridge.Domain.DTOs.Auth;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterClientAsync(RegisterClientDto dto);
        Task<AuthResponseDto> RegisterServiceProviderAsync(RegisterServiceProviderDto dto);
        Task<AuthResponseDto> LoginAsync(LoginDto dto);
    }
}
