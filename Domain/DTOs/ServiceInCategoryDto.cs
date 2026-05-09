namespace SkillBridge.Domain.DTOs
{
    public class ServiceInCategoryDto
    {
        public int Id { get; set; }
        public  string Title { get; set; }
        public decimal Price { get; set; }
        public string Description { get; set; }
        public byte[]? ImageUrl { get; set; }
    }
}
