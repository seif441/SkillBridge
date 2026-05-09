using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using SkillBridge.Domain.Enums;

namespace SkillBridge.Services
{
    public class ProviderService : IProviderService 
    {
        private readonly IRepository<Service> _ServiceRepo;
        private readonly IRepository<Order> _OrderRepo;
        private readonly IRepository<Provider> _ProviderRepo;

        public ProviderService(IRepository<Service> serviceRepo, IRepository<Order> orderRepo, IRepository<Provider> providerRepo)
        {
            _ServiceRepo = serviceRepo;
            _OrderRepo = orderRepo;
            _ProviderRepo = providerRepo;
        }

        public async Task  AcceptOrderAsync(int serviceId, int orderId)
        {
            var order = await _OrderRepo.GetByIdAsync(orderId);

            if (order == null) 
                throw new ArgumentException($"Order with ID {orderId} not found.");
            if(order.ServiceId != serviceId) 
                throw new UnauthorizedAccessException("You are not authorized to accept this order.");
            order.Status = OrderStatus.Accepted;
            await _OrderRepo.UpdateAsync(order);

        }

        public async Task CreateServiceAsync(ServiceDto serviceDto)
        {
            if (serviceDto == null) throw new ArgumentNullException(nameof(serviceDto));

            byte[]? imageBytes = null;

            if (serviceDto.ImageUrl != null && serviceDto.ImageUrl.Length > 0)
            {
                using (var stream = new MemoryStream())
                {
                    await serviceDto.ImageUrl.CopyToAsync(stream);
                    imageBytes = stream.ToArray(); 
                }
            }

            var service = new Service
            {
                Title = serviceDto.Title,
                Description = serviceDto.Description,
                ImageUrl = imageBytes,
                Price = serviceDto.Price,
                Status = serviceDto.Status,
                DurationInDays = serviceDto.DurationInDays,
                CategoryId = serviceDto.CategoryId,
                ServiceProviderId = serviceDto.ServiceProviderId
            };

            await _ServiceRepo.AddAsync(service);
        }


        public async Task DeleteServiceAsync(int serviceId)
        {
            if(serviceId <= 0) 
                throw new ArgumentException("Invalid service ID.", nameof(serviceId));
            var Ser = await _ServiceRepo.GetByIdAsync(serviceId);
            if(Ser == null) 
                throw new ArgumentException($"Service with ID {serviceId} not found.");
            await _ServiceRepo.DeleteAsync(Ser);

        }

        public Task<ActiveDashboardDto> GetActiveDashboardAsync(int serviceProviderId)
        {
            throw new NotImplementedException();
        }

        public async Task<List<ResponseServiceDto>> GetServicesByProviderIdAsync(int serviceProviderId)
        {
            var services = await _ServiceRepo.GetAllAsyncInclude(
                p => p.ServiceProviderId == serviceProviderId,
                p => p.ServiceProvider
            );

            if (!services.Any())
                throw new ArgumentException(
                    $"No services found for provider with ID {serviceProviderId}."
                );

            return services.Select(service => new ResponseServiceDto
            {
                Title = service.Title,
                Description = service.Description,
                ImageBytes = service.ImageUrl,
                Price = service.Price,
                Status = service.Status,
                DurationInDays = service.DurationInDays,
                CategoryId = service.CategoryId,
                ServiceProviderId = service.ServiceProviderId

            }).ToList();
        }

        public async Task RejectOrderAsync(int serviceId, int orderId)
        {
            var order = await _OrderRepo.GetByIdAsync(orderId);

            if (order == null)
                throw new ArgumentException($"Order with ID {orderId} not found.");
            if (order.ServiceId != serviceId)
                throw new UnauthorizedAccessException("You are not authorized to reject this order.");
            order.Status = OrderStatus.Rejected;
            await _OrderRepo.UpdateAsync(order);
        }

        public async Task UpdateServiceAsync(int serviceId, ServiceDto serviceDto)
        {
            var service = await _ServiceRepo.GetByIdAsync(serviceId);
            
            if (service == null)
                throw new ArgumentException($"Service with ID {serviceId} not found.");

            service.Title = serviceDto.Title;
            service.Description = serviceDto.Description;
            service.Price = serviceDto.Price;
            service.Status = serviceDto.Status;
            service.DurationInDays = serviceDto.DurationInDays;
            service.CategoryId = serviceDto.CategoryId;

            await _ServiceRepo.UpdateAsync(service);
        }
    }
}
