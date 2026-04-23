namespace SkillBridge.Domain.DTOs
{
    public class CategoryWithServicesDto
    {
        public int CategoryId { get; set; }
        public string Name { get; set; }
        public string Slug { get; set; }

        public List<ServiceInCategoryDto> Services { get; set; }
    }
}
