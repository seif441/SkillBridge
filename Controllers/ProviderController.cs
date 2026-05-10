using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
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

            return Ok(await _PS.GetServicesByProviderIdAsync(Id));
        }

        [HttpPost("CreateService")]
        public async Task<IActionResult> CreateService([FromForm] ServiceDto service)
        {
            await _PS.CreateServiceAsync(service);
            return Ok();
        }

        [HttpDelete("DeleteService")]
        public async Task<IActionResult> DeleteService(int serviceId)
        {
            await _PS.DeleteServiceAsync(serviceId);
            return Ok();
        }
        [HttpPut("AcceptOrder")]
        public async Task<IActionResult> AcceptOrder(int serviceId, int orderId)
        {
            await _PS.AcceptOrderAsync(serviceId, orderId);
            return Ok();

        }

        [HttpPut("UpdateService")]
        public async Task<IActionResult> UpdateService(int serviceId, [FromBody] ServiceDto service)
        {
            await _PS.UpdateServiceAsync(serviceId, service);
            return Ok();
        }

        [HttpPut("RejectOrder")]
        public async Task<IActionResult> RejectOrder(int serviceId, int orderId)
        {
            await _PS.RejectOrderAsync(serviceId, orderId);
            return Ok();
        }

        [HttpGet("Dashboard")]
        public async Task<IActionResult> GetDashboard(int providerId)
        {
            return Ok(await _PS.GetProviderDashboardAsync(providerId));
        }
    }
}
