using System.ComponentModel.DataAnnotations.Schema;

namespace SkillBridge.Domain.Models
{
    public class Message
    {
        public int Id { get; set; }
        [ForeignKey("Sender")]
        public int SenderId { get; set; }

        [ForeignKey("Reciever")]
        public int RecieverId { get; set; }
        public string Content { get; set; }
        public string? ImageUrl { get; set; }
        public bool IsRead { get; set; }
        public DateTime CreatedAt { get; set; }
        public virtual User Sender { get; set; }
        public virtual User Reciever { get; set; }

    }
}
