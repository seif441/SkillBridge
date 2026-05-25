using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.Interfaces.IService;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly IOrderService _orderService;
        public OrderController(IOrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpPut("CancelOrder/{orderId}")]
        public async Task<IActionResult> CancelOrder(int orderId)
        {
            try
            {
                await _orderService.CancelOrderAsync(orderId);
                return Ok("Order cancelled successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpPut("CompleteOrder/{orderId}")]
        public async Task<IActionResult> CompleteOrder(int orderId)
        {
            try
            {
                await _orderService.CompleteOrderAsync(orderId);
                return Ok("Order completed successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpGet("GetOrdersByCustomerId/{customerId}")]
        public async Task<IActionResult> GetOrdersByCustomerId(int customerId)
        {
            try
            {
                var orders = await _orderService.GetOrdersByCustomerIdAsync(customerId);
                return Ok(orders);
            }
               catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        
        [HttpGet("GetOrdersByServiceId/{serviceId}")]
        [Microsoft.AspNetCore.Authorization.Authorize]
        public async Task<IActionResult> GetOrdersByServiceId(int serviceId)
        {
            try
            {
                var orders = await _orderService.GetOrdersByServiceIdAsync(serviceId);
                return Ok(orders);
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
