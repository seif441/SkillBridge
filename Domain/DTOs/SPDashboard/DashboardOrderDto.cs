namespace SkillBridge.Domain.DTOs.SPDashboard
{
    public class DashboardOrderDto
    {
        public int OrderId { get; set; }

        public string ServiceTitle { get; set; }

        public string ClientName { get; set; }

        public DateOnly? Deadline { get; set; }

        public string Status { get; set; }
    }
}
