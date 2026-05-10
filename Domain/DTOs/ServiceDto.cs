using SkillBridge.Domain.Models;
using SkillBridge.Domain.Enums;
using System.ComponentModel.DataAnnotations.Schema;

namespace SkillBridge.Domain.Models
{
    public class ServiceDto
    {
        public string Title { get; set; } = string.Empty;
        public int? Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public IFormFile? ImageUrl { get; set; }
        public decimal Price { get; set; }
        public ServiceStatus Status { get; set; }
        public int DurationInDays { get; set; }

        public int? CategoryId { get; set; }
       public decimal? Score { get; set; }

        public int ServiceProviderId { get; set; }
     
    }
}
