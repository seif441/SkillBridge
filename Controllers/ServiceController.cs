using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.Interfaces.IService;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServiceController : ControllerBase
    {
        private readonly IServiceService _serviceService;

        public ServiceController(IServiceService serviceService)
        {
            _serviceService = serviceService;
        }

        [Authorize(Roles = "ServiceProvider")]
        [HttpGet("orders/count")]
        public async Task<IActionResult> GetOrdersCount(int serviceId)
        {
            try
            {
                var count = await _serviceService.GetOrdersCountAsync(serviceId);
                return Ok(count);
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [Authorize(Roles = "ServiceProvider")]
        [HttpGet("services-with-orders")]
        public async Task<IActionResult> GetServicesWithOrders()
        {
            try
            {
                var services = _serviceService.GetServicesWithOrdersAsync;
                return Ok(services);
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("Service-By-Id/{serviceId}")]
        public async Task<IActionResult> GetServiceById(int serviceId)
        {
            try
            {
                var service = await _serviceService.GetServiceByIdAsync(serviceId);
                return Ok(service);
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("Service-by-category/{categoryId}")]
        public async Task<IActionResult> GetServicesByCategoryId(int categoryId)
        {
            try
            {
                var services = await _serviceService.GetServicesWithCategoryIdAsync(categoryId);
                return Ok(services);
            }
            catch (Exception ex)
            {

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("services")]
        public async Task<IActionResult> GetAllApprovedServices()
        {

            try
            {
                var approvedServices = await _serviceService.GetAllApprovedServices();
                return Ok(approvedServices);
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
