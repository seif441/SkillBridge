namespace SkillBridge.Domain.DTOs
{
    public class CategoryDto
    {
        public int? Id { get; set; }
        public required string Name { get; set; }
        public required string Slug { get; set; }
        public string? IconUrl { get; set; }
    }
}
