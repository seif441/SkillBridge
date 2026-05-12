using Microsoft.EntityFrameworkCore;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Services
{
    public class RatingService : IRating
    {
        private readonly IRepository<Rating> _Rating;
        private readonly IRepository<Service> _Service;

        public RatingService(IRepository<Rating> Rating, IRepository<Service> service)
        {
            _Rating = Rating;
            _Service = service;
        }

        public async Task <decimal> CalculateAvgScore(int serviceID)
        {
            var ratings = await _Rating.GetAllAsyncInclude(
         r => r.ServiceId == serviceID
     );

            if (!ratings.Any())
            {
                return 0;
            }
            decimal avgScore = (decimal)ratings.Average(r => r.Score);
            var service = await _Service.GetByIdAsync(serviceID);

            if (service != null)
            {
                service.AvgScore = avgScore;

                await _Service.UpdateAsync(service);
            }

            return avgScore;
        }

        }
    }


