namespace SkillBridge.Domain.DTOs
{
    public class ConversationDto
    {
        public int Id { get; set; }
        public int ClientId { get; set; }
        public string ClientName { get; set; } = string.Empty;
        public int ProviderId { get; set; }
        public string ProviderName { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
