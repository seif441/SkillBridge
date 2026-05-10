namespace SkillBridge.Domain.DTOs.SPDashboard
{
    public class DashboardDto
    {
        public decimal TotalEarnings { get; set; }

        public int ActiveOrders { get; set; }

        public int PendingOrders { get; set; }

        public double AverageRating { get; set; }

        public int TotalReviews { get; set; }

        public List<DashboardOrderDto> ActiveOrdersList { get; set; } = new();

        public List<DashboardRequestDto> NewRequests { get; set; } = new();
    }
}