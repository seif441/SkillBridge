using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IAdmin
    {
        Task ApproveProvider(int providerId);
        Task RejectProvider(int providerId);

        Task ApproveService(int serviceId);
        Task RejectService(int serviceId);
        Task<int> GetProviderCount();
        Task<int> GetServiceCount();
        Task<List<ServiceProviderDto>> GetALLProviders();

        Task<List<ServiceResponseDto>> GetALLServices();

        Task<List<ServiceProviderDto>> GetProvidersByStatus(SPStatus state);
        Task<List<ServiceResponseDto>> GetServiceByStatus(ServiceStatus state);


    }
}
