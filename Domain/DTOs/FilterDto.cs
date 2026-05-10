namespace SkillBridge.Domain.DTOs
{
    public class FilterDto
    {
        public int? CategoryID { get; set; }
        //public decimal? PriceRange { get; set; }

        public decimal? MinPrice { get; set; }

        public decimal? MaxPrice { get; set; }
        public int? Ratingscore { get; set; }
    }
}
