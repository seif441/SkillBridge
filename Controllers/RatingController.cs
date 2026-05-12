using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RatingController : ControllerBase
    {
        private readonly IRating _Rating;
        public RatingController(IRating rate){
            _Rating= rate;
        }

        [HttpGet("AvgScore")]
        public async Task<IActionResult> CalculateAvgScore(int serviceID)
        {
            try
            {
                var result = await _Rating.CalculateAvgScore(serviceID);
                return Ok(new
                {
                    AvgScore = result
                });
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
