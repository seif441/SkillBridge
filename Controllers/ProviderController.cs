using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [Authorize(Roles = "ServiceProvider")]
    [Route("api/[controller]")]
    [ApiController]
    public class ProviderController : ControllerBase
    {
        private readonly IProviderService _PS;
        public ProviderController(IProviderService PS)
        {
            _PS = PS;
        }

        [HttpGet("GetServiceByProviderId")]
        public async Task<IActionResult> GetServiceByProviderId(int Id)
        {
            try
            {
                return Ok(await _PS.GetServicesByProviderIdAsync(Id));
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPost("CreateService")]
        public async Task<IActionResult> CreateService([FromForm] ServiceDto service)
        {
            try
            {
                var message = await _PS.CreateServiceAsync(service);
                return Ok(new{Message = message});
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpDelete("DeleteService")]
        public async Task<IActionResult> DeleteService(int serviceId)
        {
            try
            {
                await _PS.DeleteServiceAsync(serviceId);
                return Ok();
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpPut("AcceptOrder")]
        public async Task<IActionResult> AcceptOrder(int serviceId, int orderId)
        {
            try
            {
                await _PS.AcceptOrderAsync(serviceId, orderId);
                return Ok();
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }

        }

        [HttpPut("UpdateService")]
        public async Task<IActionResult> UpdateService(int serviceId, [FromBody] ServiceDto service)
        {
            try
            {
                await _PS.UpdateServiceAsync(serviceId, service);
                return Ok();
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPut("RejectOrder")]
        public async Task<IActionResult> RejectOrder(int serviceId, int orderId)
        {
            try
            {
                await _PS.RejectOrderAsync(serviceId, orderId);
                return Ok();
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("Dashboard")]
        public async Task<IActionResult> GetDashboard(int providerId)
        {
            try
            {
                return Ok(await _PS.GetProviderDashboardAsync(providerId));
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
