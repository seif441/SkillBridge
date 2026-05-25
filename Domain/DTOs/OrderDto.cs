using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.DTOs
{
    public class OrderDto
    {
        public int Id { get; set; }

        public int ClientId { get; set; }

        public int ServiceId { get; set; }

        public string ClientName { get; set; } = string.Empty;

        public string ServiceTitle { get; set; } = string.Empty;

        public OrderStatus Status { get; set; }

        public string? RequirementsNote { get; set; }

        public DateOnly? Deadline { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}
