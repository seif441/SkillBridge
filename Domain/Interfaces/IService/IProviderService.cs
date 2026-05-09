using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IProviderService 
    {
        Task AcceptOrderAsync(int serviceProviderId, int orderId);
        Task RejectOrderAsync(int serviceProviderId, int orderId);
        Task<ActiveDashboardDto> GetActiveDashboardAsync(int serviceProviderId);
        Task CreateServiceAsync(ServiceDto serviceDto);
        Task UpdateServiceAsync(int serviceId, ServiceDto serviceDto);
        Task DeleteServiceAsync(int serviceId);
        Task<List<ResponseServiceDto>> GetServicesByProviderIdAsync(int providerId);
    }
}
