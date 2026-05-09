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
        [HttpGet("orders/count")]
        public async Task<IActionResult> GetOrdersCount(int serviceId)
        {
            var count = await _serviceService.GetOrdersCountAsync(serviceId);
            return Ok(count);
        }
        [HttpGet("services-with-orders")]
        public async Task<IActionResult> GetServicesWithOrders()
        {
            var services = _serviceService.GetServicesWithOrdersAsync;
            return Ok(services);
        }
        [HttpGet("{serviceId}")]
        public async Task<IActionResult> GetServiceById(int serviceId)
        {
            var service = await _serviceService.GetServiceByIdAsync(serviceId);
            return Ok(service);
        }
        [HttpGet("Service-by-category/{categoryId}")]
        public async Task<IActionResult> GetServicesByCategoryId(int categoryId)
        {
            var services = await _serviceService.GetServicesWithCategoryIdAsync(categoryId);
            return Ok(services);
        }
    }
}
