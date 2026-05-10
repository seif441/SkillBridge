using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Services
{
    public class ServiceService : IServiceService
    {
        private readonly IRepository<Order> _Repo;
        private readonly IRepository<Service> _serviceRepo;
        public ServiceService(IRepository<Order> Repo, IRepository<Service> serviceRepo)
        {
            _Repo = Repo;
            _serviceRepo = serviceRepo;
        }

        public async Task<IEnumerable<ServiceWithOrdersDto>> GetServicesWithOrdersAsync(int providerId)
        {
            var services = await _serviceRepo.GetAllAsyncInclude(
                s => s.ServiceProviderId == providerId,
                s => s.Orders 
            );

            return services.Select(s => new ServiceWithOrdersDto
            {
                ServiceId = s.Id,
                Title = s.Title,
                Orders = s.Orders.Select(o => new OrderDto
                {
                    ClientId = o.ClientId,
                    ServiceId = o.ServiceId,
                    Status = o.Status,
                    RequirementsNote = o.RequirementsNote,
                    Deadline = o.Deadline,
                    CreatedAt = o.CreatedAt,
                    AcceptedAt = o.AcceptedAt,
                    CompletedAt = o.CompletedAt
                }).ToList()
            }).ToList();
        }

        public async Task<int> GetOrdersCountAsync(int ServiceId)
        {
            var orders = await _Repo.GetAllAsync();
            if(orders == null)
                throw new Exception("No orders found.");
            return orders.Count(x => x.ServiceId == ServiceId);
        }

        public async Task<IEnumerable<Service>> GetAllServicesAsync()
        {
            return await _serviceRepo.GetAllAsyncInclude(
                null,
                s => s.ServiceProvider,
                s => s.Category
            );
        }
    }
}
