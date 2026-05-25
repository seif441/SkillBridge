using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;
using System.Runtime.InteropServices;
using Microsoft.EntityFrameworkCore;

namespace SkillBridge.Services
{
    public class AdminService : IAdmin
    {
        private readonly IRepository<Provider> _serviceProvider;
        private readonly IRepository<Service> _service;

        public AdminService(IRepository<Provider> serviceProvider, IRepository<Service> service)
        {
            _serviceProvider = serviceProvider;
            _service = service;
        }

        public async Task ApproveProvider(int providerId)
        {
            var provider = await _serviceProvider.GetByIdAsync(providerId);
            if (provider == null)
            {
                throw new Exception("Provider not found");
            }
            if (provider.Status == SPStatus.Active)
            {
                throw new Exception("Provider is already active");
            }

            provider.Status = SPStatus.Active;
            await _serviceProvider.UpdateAsync(provider);
        }
        public async Task RejectProvider(int providerId)
        {
            var provider = await _serviceProvider.GetByIdAsync(providerId);
            if (provider == null)
            {
                throw new Exception("Provider not found");
            }
            if (provider.Status == SPStatus.Rejected)
            {
                throw new Exception("Provider is already rejected");
            }

            provider.Status = SPStatus.Rejected;
            await _serviceProvider.UpdateAsync(provider);
        }

        public async Task ApproveService(int serviceId)
        {
            var service = await _service.GetByIdAsync(serviceId);
            if (service == null)
            {
                throw new Exception("Service not found");
            }
            if (service.Status == ServiceStatus.Approved)
            {
                throw new Exception("Service is already approved");
            }

            service.Status = ServiceStatus.Approved;
            await _service.UpdateAsync(service);
        }
        public async Task RejectService(int serviceId)
        {
            var service = await _service.GetByIdAsync(serviceId);
            if (service == null)
            {
                throw new Exception("Service not found");
            }
            if (service.Status == ServiceStatus.Rejected)
            {
                throw new Exception("Service is already rejected");
            }

            service.Status = ServiceStatus.Rejected;
            await _service.UpdateAsync(service);
        }
        public async Task<int> GetProviderCount()
        {
            var providers = await _serviceProvider.GetAllAsync();

            return providers.Count();
        }
        public async Task<int> GetServiceCount()
        {
            var services = await _service.GetAllAsync();
            return services.Count();
        }
        public async Task<List<ServiceProviderDto>> GetALLProviders()
        {
            var providers = await _serviceProvider.GetAllAsync();

            return providers.Select(p => new ServiceProviderDto
            {
                Id = p.ID,
                TotalEarnings = p.TotalEarnings,
                Name = p.Name,
                CreatedAt = p.CreatedAt,
                Email = p.Email,
                Status = p.Status,

                Services = p.Services?.Select(s => new ServiceDto
                {
                    Description = s.Description,
                    Price = s.Price,
                }).ToList() ?? new List<ServiceDto>(),

                Rating = p.Services?
                    .SelectMany(s => s.Ratings ?? new List<Rating>())
                    .Select(r => new RatingDto
                    {
                        Comment = r.Comment,
                        Score = r.Score
                    }).ToList() ?? new List<RatingDto>(),

            }).ToList();
        }
        public async Task<List<ServiceResponseDto>> GetALLServices()
        {
            var services = await _service.GetAllAsync();

            return services.Select(s => new ServiceResponseDto
            {

                Title = s.Title,
                Description = s.Description,
                Price = s.Price,
                CategoryId = s.CategoryId,
                ServiceProviderId = s.ServiceProviderId,
                DurationInDays = s.DurationInDays,
                ImageBytes = s.ImageUrl,
                AvgScore = s.AvgScore,
                Id = s.Id

            }).ToList();
        }

        public async Task<List<ServiceProviderDto>> GetProvidersByStatus(SPStatus state)
        {
            var providers = await _serviceProvider.GetAllAsyncInclude(
                p => p.Status == state,
                p => p.Services
            );

            return providers.Select(p => new ServiceProviderDto
            {
                Id = p.ID,
                Bio = p.Bio,
                PortfolioUrl = p.PortfolioUrl,
                TotalEarnings = p.TotalEarnings,
                Name = p.Name,
                CreatedAt = p.CreatedAt,
                Email = p.Email,
                Services = p.Services?.Select(s => new ServiceDto
                {
                    Description = s.Description,
                    Price = s.Price,
                }).ToList() ?? new List<ServiceDto>(),
                Rating = p.Services?
                    .SelectMany(s => s.Ratings ?? new List<Rating>())
                    .Select(r => new RatingDto
                    {
                        Comment = r.Comment,
                        Score = r.Score
                    }).ToList() ?? new List<RatingDto>(),
                Status = p.Status
            }).ToList();
        }

        public async Task<List<ServiceResponseDto>> GetServiceByStatus(ServiceStatus state)
        {
            var services = await _service.GetAllAsyncInclude(
                s => s.Status == state,
                s => s.Ratings
            );

            return services.Select(s => new ServiceResponseDto
            {
                Id = s.Id,
                Title = s.Title,
                Description = s.Description,
                Price = s.Price,
                DurationInDays = s.DurationInDays,
                CategoryId = s.CategoryId,
                ServiceProviderId = s.ServiceProviderId,
                ImageBytes = s.ImageUrl,
                AvgScore = s.AvgScore
            }).ToList();
        }




    }
}
