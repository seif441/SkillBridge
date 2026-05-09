using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;
namespace SkillBridge.Domain.DTOs
{
    public class ServiceWithOrdersDto
    {
        public int ServiceId { get; set; }
        [Required]
        public required string Title { get; set; }

        public List<OrderDto> Orders { get; set; } = new();
    }
}
