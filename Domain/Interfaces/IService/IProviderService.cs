using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.DTOs.SPDashboard;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IProviderService 
    {
        Task AcceptOrderAsync(int serviceProviderId, int orderId);
        Task RejectOrderAsync(int serviceProviderId, int orderId);
        Task<DashboardDto> GetProviderDashboardAsync(int providerId);
        Task<string> CreateServiceAsync(ServiceDto serviceDto);
        Task UpdateServiceAsync(int serviceId, ServiceDto serviceDto);
        Task DeleteServiceAsync(int serviceId);
        Task<List<ResponseServiceDto>> GetServicesByProviderIdAsync(int providerId);
    }
}
