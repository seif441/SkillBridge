using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;
using System.ComponentModel.DataAnnotations;

namespace SkillBridge.Domain.DTOs
{
    public class ServiceProviderDto 
    {
        [Required]
        public string Bio { get; set; }
        public string? PortfolioUrl { get; set; }
        public SPStatus Status { get; set; }
        public ICollection<ServiceDto> Services { get; set; } = new List<ServiceDto>();
        public ICollection<RatingDto> Rating { get; set; } = new List<RatingDto>();
        public decimal TotalEarnings { get; set; }
        public string Name { get; internal set; }
        public DateTime CreatedAt { get; internal set; }
        public string Email { get; internal set; }
        public int Id { get; set; }
    }
}
