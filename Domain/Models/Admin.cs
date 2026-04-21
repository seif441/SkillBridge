namespace SkillBridge.Domain.Models
{
    public class Admin
    {
        public int Id { get; set; }

        public virtual User user { get; set; } = null!;
    }

}
