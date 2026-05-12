namespace SkillBridge.Domain.DTOs
{
    public class ServiceResponseDto
    {
        public int Id { get; set; }
        public string ProviderName { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public byte[]? ImageBytes { get; set; }
        public decimal Price { get; set; }
        public int DurationInDays { get; set; }
        public int? CategoryId { get; set; }
        public int ServiceProviderId { get; set; }
        public decimal? AvgScore { get; set; }
    }
}
