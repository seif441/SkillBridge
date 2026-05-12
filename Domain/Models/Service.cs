using SkillBridge.Domain.Models;
using SkillBridge.Domain.Enums;
using System.ComponentModel.DataAnnotations.Schema;

namespace SkillBridge.Domain.Models
{
    public class Service
    {
        public int Id { get; set; }

        public string Title { get; set; }
        public string Description { get; set; }
        public byte[]? ImageUrl { get; set; }
        public decimal Price { get; set; }
        public decimal? AvgScore { get; set; }
        public ServiceStatus Status { get; set; }
        public int DurationInDays { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }


        [ForeignKey("Category")]
        public int? CategoryId { get; set; }

        [ForeignKey("ServiceProvider")]
        public int ServiceProviderId { get; set; }
        public virtual Category? Category { get; set; }
     
        public ICollection<Rating> Ratings { get; set; }
        public virtual Provider ServiceProvider { get; set; }
        public virtual ICollection<Order> Orders { get; set; } = new List<Order>();

    }
}
