namespace SkillBridge.Domain.Models
{
    public class Client
    {
        public int Id { get; set; }

        public virtual User user { get; set; } = null!;
        public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
    }

}
