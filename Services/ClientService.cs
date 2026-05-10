using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using SkillBridge.Data;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;
using System.Runtime.InteropServices;

namespace SkillBridge.Services
{
    public class ClientService : IClientService
    {
        private readonly IRepository<Order> _Order;
        private readonly IRepository<Rating> _Rating;
        private readonly IRepository<Service> _Service;
        public ClientService(IRepository<Order> Order, IRepository<Rating> Rating, IRepository<Service> Service)
        {
            _Order = Order;
            _Rating = Rating;
            _Service = Service;
        }
        public async Task AddOrder(int ServiceID, OrderDto order, int ClientID)
        {
            /*===========================================================
             -made a variable to hold the service details
             -check if the service exist or not before creating the order
             ===========================================================*/
            var Service = await _Service.GetByIdAsync(ServiceID);
            var client = await _Order.GetByIdAsync(ClientID);

            /*==========validating the service existance==========*/
            if (Service == null)
            {
                throw new Exception("No Services Found");
            }
            if (client == null)
            {
                throw new Exception("client not found");
            }


            /*===========================================================
             -the service is available and now we can create the order
             -we will the set  the order information
             ==========================================================*/
            var NewOrder = new Order
            {
                ServiceId = ServiceID,
                ClientId = ClientID,
                RequirementsNote = order.RequirementsNote,
                Deadline = order.Deadline,
                CreatedAt = DateTime.Now,
                AcceptedAt = null,
                CompletedAt = null,
                Status = OrderStatus.Pending,
            };

            /* wait for the order to be added to the database then make the order*/
            await _Order.AddAsync(NewOrder);
        }

        public async Task<decimal> GetMaxPrice()
        {
            /*=========Get all the services available========*/
            var service = await _Service.GetAllAsync();
            /*==========validating the service existance==========*/
            if (service == null)
            {
                throw new Exception("No services found.");
            }
            /*=============Get the highest service in price==========================*/
            var maxPriceService = await _Service.GetMaxAsync<decimal>("Price");
            /*=========Return the service with max price==================*/
            return maxPriceService;
        }

        public async Task<decimal> GetMinPrice()
        {
            /*=========Get all the services available========*/
            var service = await _Service.GetAllAsync();
            /*==========validating the service existance==========*/
            if (service == null)
            {
                throw new Exception("No services found.");
            }
            /*=============Get the lowest service in price==========================*/
            var minPriceService = await _Service.GetMinAsync<decimal>("Price");
            /*=========Return the service with min price==================*/
            return minPriceService;
        }
        public async Task<decimal> GetMaxScore()
        {
            /*=========Get all the Ratings available in service========*/
            var rate = await _Rating.GetAllAsync();
            if (rate == null)
            {
                throw new Exception("No services found.");
            }
            /*=============Get the highest service in score=========================*/
            var maxScore = await _Rating.GetMaxAsync<decimal>("Score");
            /*=========Return the service with max score==================*/
            return maxScore;
        }
        public async Task<decimal> GetMinScore()
        {
            /*=========Get all the Ratings available in service========*/
            var rate = await _Rating.GetAllAsync();
            if (rate == null)
            {
                throw new Exception("No services found.");
            }
            /*=============Get the min service in score=========================*/
            var minScore = await _Rating.GetMinAsync<decimal>("Score");
            /*=========Return the service with min score==================*/
            return minScore;
        }

        public async Task<List<ServiceDto>> BrowseService(FilterDto filteredData)
        {

            var query = _Service.GetQueryable();


            if (filteredData.CategoryID != null)
            {
                query = query.Where(s => s.CategoryId == filteredData.CategoryID);
            }


            if (filteredData.Ratingscore != null)
            {
                query = query.Where(s => s.Ratings.Any(r => r.Score == filteredData.Ratingscore));
            }

            if (filteredData.MaxPrice != null)
            {
                query = query.Where(s => s.Price <= filteredData.MaxPrice);
            }

            if (filteredData.MinPrice != null)
            {
                query = query.Where(s => s.Price >= filteredData.MinPrice);
            }

            var services = await query.ToListAsync();

            //if (!services.Any())
            //{
            //    throw new Exception("No Services Found");
            //}

            var result = services.Select(s => new ServiceDto
            {
                Title = s.Title,
                Description = s.Description,
                ServiceProviderId = s.ServiceProviderId,
                CategoryId = s.CategoryId,
                Price = s.Price,
                Score = s.Ratings != null && s.Ratings.Any()? s.Ratings.First().Score: 0
            }).ToList();

            return result;

        }
        public async Task<List<ServiceDto>> SearchServices(SearchDto searchKey)
        {
           
            if (string.IsNullOrWhiteSpace(searchKey.Query))
            {
                throw new Exception("Searching key is not valid");
            }

            var searchQuery = searchKey.Query.Trim().ToLower();

            var searchedData = await _Service.GetQueryable()
                .Where(s => s.Title != null &&
                            s.Title.ToLower().Contains(searchQuery))
                .Select(s => new ServiceDto
                {
                    Title = s.Title,
                    Description = s.Description,
                    Price = s.Price,
                    ServiceProviderId = s.ServiceProviderId,
                })
                .ToListAsync();

            return searchedData;
        }


        public async Task AddReview(RatingDto Review, int OrderID)
        {

            var order = await _Order.GetByIdAsync(OrderID);
            if (order == null)
            {
                throw new Exception("No Order Found");
            }
            if (order.Status != OrderStatus.Completed)
            {
                throw new Exception("the order must be compeleted first");
            }

                var orderRating = await _Rating.GetQueryable().OfType<Rating>().FirstOrDefaultAsync(r => r.OrderId == OrderID);
                if (orderRating != null)
                {
                    throw new Exception("cannot add a review");

                }
                /*==========validating Order existance==========*/

                if (Review.Score < 1 || Review.Score > 5)
                {
                    throw new Exception("Score must be between 1 and 5");
                }


                var NewRating = new Rating
                {
                    Score = Review.Score,
                    Comment = Review.Comment,
                    OrderId = OrderID,
                    CreatedAt = DateTime.UtcNow
                };
                /* wait for the Rating to be added to the database then make the order*/
                await _Rating.AddAsync(NewRating);
            
           

        }

        public async Task UpdateReview(int RatingID, RatingDto UpdatedReview)
        {
            var rating = await _Rating.GetByIdAsync(RatingID);
            if (rating == null)
            {
                throw new Exception("The Rating not Found");
            }

            rating.Score = UpdatedReview.Score;
            rating.Comment = UpdatedReview.Comment;

            await _Rating.UpdateAsync(rating);
        }

        public async Task DeleteReview(int RatingID)
        {
            var rating = await _Rating.GetByIdAsync(RatingID);
            if (rating == null)
            {
                throw new Exception(" No Ratings Found");
            }
            
            await _Rating.DeleteAsync(rating);
        }
    }
}
