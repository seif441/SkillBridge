using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.Interfaces.IService;
using System.Security.Claims;

namespace SkillBridge.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ConversationController : ControllerBase
    {
        private readonly IConversationService _conversationService;

        public ConversationController(IConversationService conversationService)
        {
            _conversationService = conversationService;
        }

        // ── Helpers ──────────────────────────────────────────────────────────

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // ── Endpoints ────────────────────────────────────────────────────────

        /// <summary>
        /// GET /api/Conversation/my
        /// Returns all conversations for the currently authenticated user.
        /// </summary>
        [HttpGet("my")]
        public async Task<IActionResult> GetMyConversations()
        {
            try
            {
                var userId = GetUserId();
                var conversations = await _conversationService.GetUserConversationsAsync(userId);
                return Ok(conversations);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        /// <summary>
        /// GET /api/Conversation/{conversationId}/messages
        /// Returns all messages for a conversation.
        /// Only accessible by conversation members (client or provider).
        /// </summary>
        [HttpGet("{conversationId:int}/messages")]
        public async Task<IActionResult> GetMessages(int conversationId)
        {
            try
            {
                var userId = GetUserId();
                var messages = await _conversationService
                    .GetMessagesByConversationAsync(conversationId, userId);
                return Ok(messages);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Forbid();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { Message = ex.Message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }
    }
}
