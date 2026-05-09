using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.DTOs
{
    public class OrderDto
    {
        public int? Id { get; set; }
        public int ClientId { get; set; }

        public int ServiceId { get; set; }

        public OrderStatus Status { get; set; } = OrderStatus.Pending;

        public string? RequirementsNote { get; set; }

        public DateOnly? Deadline { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime? AcceptedAt { get; set; }

        public DateTime? CompletedAt { get; set; }
    }
}
