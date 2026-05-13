using SkillBridge.Data;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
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
                    //ClientId = o.ClientId,
                    //ServiceId = o.ServiceId,
                    //Status = o.Status,
                    RequirementsNote = o.RequirementsNote,
                    Deadline = o.Deadline,
                    //CreatedAt = o.CreatedAt,
                    //AcceptedAt = o.AcceptedAt,
                    //CompletedAt = o.CompletedAt
                }).ToList()
            }).ToList();
        }

        public async Task<int> GetOrdersCountAsync(int ServiceId)
        {
            var orders = await _Repo.GetAllAsync();
            if (orders == null)
                throw new Exception("No orders found.");
            return orders.Count(x => x.ServiceId == ServiceId);
        }

        public async Task<ServiceResponseDto> GetServiceByIdAsync(int serviceId)
        {
            var service = await _serviceRepo.GetOneAsyncInclude(
                s => s.Id == serviceId,
                s => s.ServiceProvider
            );
            if (service == null)
                throw new Exception("Service not found.");
            return new ServiceResponseDto
            {
                Id = service.Id,
                ProviderName = service.ServiceProvider.Name,
                Title = service.Title,
                Description = service.Description,
                Price = service.Price,
                DurationInDays = service.DurationInDays,
                ImageBytes = service.ImageUrl,
                CategoryId = service.CategoryId,
                ServiceProviderId = service.ServiceProviderId,
            };

        }

        public async Task<IEnumerable<ServiceResponseDto>> GetServicesWithCategoryIdAsync(int categoryId)
        {
            var services = await _serviceRepo.GetAllAsyncInclude(
                s => s.CategoryId == categoryId,
                s => s.ServiceProvider
            );

            return services.Select(s => new ServiceResponseDto
            {
                Id = s.Id,
                ProviderName = s.ServiceProvider.Name,
                Title = s.Title,
                Description = s.Description,
                Price = s.Price,
                DurationInDays = s.DurationInDays,
                ImageBytes = s.ImageUrl,
                CategoryId = s.CategoryId,
                ServiceProviderId = s.ServiceProviderId,
            }).ToList();
        }

        public async Task<List<ServiceResponseDto>> GetAllApprovedServices()
        {
            var approvedService = await _serviceRepo.GetAllAsyncInclude(s => s.Status == ServiceStatus.Approved , s => s.ServiceProvider);
            if (approvedService == null)
            {
                throw new Exception(" No services found");
            }
            return approvedService.Select(s => new ServiceResponseDto
            {
                ProviderName = s.ServiceProvider.Name,
                Title = s.Title,
                Description = s.Description,
                Price = s.Price,
                DurationInDays = s.DurationInDays,
                CategoryId = s.CategoryId,
                ImageBytes = s.ImageUrl,
                Id =s.Id,
                AvgScore=s.AvgScore
            }).ToList();
        }
    }
}
