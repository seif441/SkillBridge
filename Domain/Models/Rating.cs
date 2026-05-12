namespace SkillBridge.Domain.Models
{
    public class Rating
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public int Score { get; set; }
        public string? Comment { get; set; }
        public DateTime CreatedAt { get; set; }
        public virtual Order Order { get; set; } = null!;
        public int ServiceId { get; internal set; }
    }
}
