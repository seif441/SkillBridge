using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.DTOs.SPDashboard;
using Microsoft.EntityFrameworkCore;

namespace SkillBridge.Services
{
    public class ProviderService : IProviderService 
    {
        private readonly IRepository<Service> _ServiceRepo;
        private readonly IRepository<Order> _OrderRepo;
        private readonly IRepository<Provider> _ProviderRepo;
        private readonly IRepository<Rating> _RatingRepo;

        public ProviderService(IRepository<Service> serviceRepo, IRepository<Order> orderRepo, IRepository<Provider> providerRepo, IRepository<Rating> ratingRepo)
        {
            _ServiceRepo = serviceRepo;
            _OrderRepo = orderRepo;
            _ProviderRepo = providerRepo;
            _RatingRepo = ratingRepo;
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

        public async Task<String> CreateServiceAsync(ServiceDto serviceDto)
        {
            var provider = await _ProviderRepo.GetByIdAsync(serviceDto.ServiceProviderId);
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
                Status = ServiceStatus.Pending,
                DurationInDays = serviceDto.DurationInDays,
                CategoryId = serviceDto.CategoryId,
                ServiceProviderId = serviceDto.ServiceProviderId
            };

            await _ServiceRepo.AddAsync(service);
            return "Service created successfully and is waiting for admin approval.";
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


        public async Task<DashboardDto> GetProviderDashboardAsync(int providerId)
        {
            var Order= await _OrderRepo.GetAllAsyncInclude
                (
                o => o.Service.ServiceProviderId == providerId,
                o => o.Service,
                o => o.Rating,
                o => o.Client
                );
            var ordersList = Order.ToList();
            return new DashboardDto
            {
                TotalEarnings = ordersList
                    .Where(o => o.Status == OrderStatus.Accepted)
                    .Sum(o => o.Service.Price),

                ActiveOrders = ordersList
                    .Count(o => o.Status == OrderStatus.Accepted),

                PendingOrders = ordersList
                    .Count(o => o.Status == OrderStatus.Pending),

                AverageRating = ordersList
                    .Where(o => o.Rating != null)
                    .Select(o => (double)o.Rating!.Score)
                    .DefaultIfEmpty(0)
                    .Average(),

                TotalReviews = ordersList
                    .Count(o => o.Rating != null),

                ActiveOrdersList = ordersList
                    .Where(o => o.Status == OrderStatus.Accepted)
                    .Select(o => new DashboardOrderDto
                    {
                        OrderId = o.Id,
                        ServiceTitle = o.Service.Title,
                        ClientName = o.Client.Name,
                        Status = o.Status.ToString()
                    }).ToList(),

                NewRequests = ordersList
                    .Where(o => o.Status == OrderStatus.Pending)
                    .Select(o => new DashboardRequestDto
                    {
                        OrderId = o.Id,
                        ServiceTitle = o.Service.Title,
                        ClientName = o.Client.Name,
                    }).ToList()
            };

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
            service.DurationInDays = serviceDto.DurationInDays;
            service.CategoryId = serviceDto.CategoryId;

            await _ServiceRepo.UpdateAsync(service);
        }

    }
}