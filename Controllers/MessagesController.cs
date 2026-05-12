using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class MessagesController : ControllerBase
    {
        private readonly IRepository<Message> _messageRepo;

        public MessagesController(IRepository<Message> messageRepo)
        {
            _messageRepo = messageRepo;
        }

        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetOrderMessages(int orderId)
        {
            try
            {
                var messages = await _messageRepo.GetAllAsyncInclude(
                    m => m.OrderId == orderId
                );

                var result = messages.OrderBy(m => m.CreatedAt).Select(m => new
                {
                    m.Id,
                    m.Content,
                    m.SenderId,
                    m.ReceiverId,
                    m.IsRead,
                    m.CreatedAt
                });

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
    }
}