namespace SkillBridge.Domain.Models
{
    public class Client : User
    {
        public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
    }

}
