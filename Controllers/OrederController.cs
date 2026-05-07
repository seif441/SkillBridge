using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.Interfaces.IService;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrederController : ControllerBase
    {
        private readonly IOrderService _orderService;
        public OrederController(IOrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpPut("CancelOrder/{orderId}")]
        public async Task<IActionResult> CancelOrder(int orderId)
        {
            await _orderService.CancelOrderAsync(orderId);
            return Ok("Order cancelled successfully.");
        }
        [HttpPut("CompleteOrder/{orderId}")]
        public async Task<IActionResult> CompleteOrder(int orderId)
        {
            await _orderService.CompleteOrderAsync(orderId);
            return Ok("Order completed successfully.");
        }
        [HttpGet("GetOrdersByCustomerId/{customerId}")]
        public async Task<IActionResult> GetOrdersByCustomerId(int customerId)
        {
            var orders = await _orderService.GetOrdersByCustomerIdAsync(customerId);
            return Ok(orders);
        }
        [HttpGet("GetOrdersByServiceId/{serviceId}")]
        public async Task<IActionResult> GetOrdersByServiceId(int serviceId)
        {
            var orders = await _orderService.GetOrdersByServiceIdAsync(serviceId);
            return Ok(orders);
        }
    }
}
