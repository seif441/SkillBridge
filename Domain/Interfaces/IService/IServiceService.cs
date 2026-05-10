using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IServiceService
    {
        Task<int> GetOrdersCountAsync(int serviceId);
        Task<IEnumerable<ServiceWithOrdersDto>> GetServicesWithOrdersAsync(int providerId);
        Task<IEnumerable<Service>> GetAllServicesAsync();
    }
}
