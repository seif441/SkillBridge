using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClientController : ControllerBase
    {
        private readonly IClientService _service;

        public ClientController(IClientService service)
        {
            _service = service;
        }
        [HttpGet("MaxPrice")]
        public async Task<IActionResult> GetMaxPrice()
        {
            try
            {
                return Ok(await _service.GetMaxPrice());
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("MinPrice")]
        public async Task<IActionResult> GetMinPrice()
        {
            try
            {
                return Ok(await _service.GetMinPrice());
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("MaxScore")]
        public async Task<IActionResult> GetMaxScore()
        {
            try
            {
                return Ok(await _service.GetMaxScore());
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("MinScore")]
        public async Task<IActionResult> GetMinScore()
        {
            try
            {
                return Ok(await _service.GetMinScore());
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }

        }

        [HttpPost("{ClientID}/AddOrder/{ServiceID}")]
        [Authorize]
        public async Task<IActionResult> AddOrder(int ServiceID, [FromBody] OrderDto order, int ClientID)
        {
            try {
            await _service.AddOrder(ServiceID, order, ClientID);
            return Ok("Order added successfully");
        }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPost("Filter")]
        public async Task<IActionResult> BrowseService([FromBody] FilterDto filteredData)
        {
            try
            {
                var result = await _service.BrowseService(filteredData);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPost("Search")]
        public async Task<IActionResult> SearchServices([FromBody] SearchDto Searchkey)
        {
            try
            {
                var result = await _service.SearchServices(Searchkey);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }

        }

        [HttpPost("{OrderID}/AddReview")]
        public async Task<IActionResult> AddReview([FromBody] RatingDto Review, int OrderID)
        {
            try
            {
                await _service.AddReview(Review, OrderID);
                return Ok("Review made succesfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }

        }

        [HttpPut("{RatingID}/UpdatetheReview")]
        public async Task<IActionResult> UpdateReview([FromRoute] int RatingID, RatingDto UpdatedReview)
        {
            try
            {
                await _service.UpdateReview(RatingID, UpdatedReview);
                return Ok("Updated Succesfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpDelete("{RatingID}/DeletedReview")]
        public async Task<IActionResult> DeleteReview(int RatingID)
        {
            try
            {
                await _service.DeleteReview(RatingID);
                return Ok("Deleted Succesfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }


    }
}
