using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IClientService
    {

        Task  AddOrder(int ServiceID, OrderDto order, int ClientID);
        Task<List<ServiceResponseDto>> BrowseService(FilterDto filteredData);

        Task<List<ServiceDto>> SearchServices(SearchDto Searchkey);
        Task AddReview (RatingDto Review , int OrderId);
        Task UpdateReview(int RatingID,RatingDto UpdatedReview);

        Task DeleteReview(int RatingID);

        Task <decimal> GetMaxPrice();
        Task<decimal> GetMinPrice();
        Task<decimal> GetMaxScore();
        Task<decimal> GetMinScore();
    }
}
