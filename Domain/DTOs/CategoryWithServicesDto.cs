namespace SkillBridge.Domain.DTOs
{
    public class CategoryWithServicesDto
    {
        public int CategoryId { get; set; }
        public required string Name { get; set; }
        public required string Slug { get; set; }

        public required List<ServiceInCategoryDto> Services { get; set; }
    }
}
