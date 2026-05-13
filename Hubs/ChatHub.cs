using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using SkillBridge.Domain.Interfaces.IService;
using System.Security.Claims;

namespace SkillBridge.Hubs
{
    [Authorize]
    public class ChatHub : Hub
    {
        private readonly IConversationService _conversationService;

        public ChatHub(IConversationService conversationService)
        {
            _conversationService = conversationService;
        }

        // ── Helpers ─────────────────────────────────────────────────────────

        private int GetUserId()
        {
            var raw = Context.UserIdentifier
                ?? throw new HubException("Unauthenticated.");
            return int.Parse(raw);
        }

        private static string GroupName(int conversationId) =>
            $"conversation-{conversationId}";

        // ── Hub Methods ──────────────────────────────────────────────────────

        /// <summary>
        /// Called by a Client to start or resume a conversation with a Provider.
        /// Returns the ConversationId so the frontend can immediately join and send messages.
        /// </summary>
        public async Task<int> StartConversation(int providerId)
        {
            var clientId = GetUserId();

            var conversation = await _conversationService
                .GetOrCreateConversationAsync(clientId, providerId);

            // Auto-join the group on StartConversation
            await Groups.AddToGroupAsync(Context.ConnectionId, GroupName(conversation.Id));

            return conversation.Id;
        }

        /// <summary>
        /// Joins the SignalR group for a specific conversation.
        /// Validates that the caller is a member before allowing join.
        /// </summary>
        public async Task JoinConversation(int conversationId)
        {
            var userId = GetUserId();

            try
            {
                await _conversationService.ValidateMemberAsync(conversationId, userId);
            }
            catch (UnauthorizedAccessException ex)
            {
                throw new HubException(ex.Message);
            }
            catch (KeyNotFoundException ex)
            {
                throw new HubException(ex.Message);
            }

            await Groups.AddToGroupAsync(Context.ConnectionId, GroupName(conversationId));
        }

        /// <summary>
        /// Sends a message to all members of the conversation group and persists it to the DB.
        /// Validates that the sender is a member of the conversation.
        /// </summary>
        public async Task SendMessage(int conversationId, int receiverId, string content)
        {
            if (string.IsNullOrWhiteSpace(content))
                throw new HubException("Message content cannot be empty.");

            var senderId = GetUserId();

            // Security: ensure sender belongs to this conversation
            try
            {
                await _conversationService.ValidateMemberAsync(conversationId, senderId);
            }
            catch (UnauthorizedAccessException ex)
            {
                throw new HubException(ex.Message);
            }
            catch (KeyNotFoundException ex)
            {
                throw new HubException(ex.Message);
            }

            // Persist to database
            var messageDto = await _conversationService.SaveMessageAsync(
                conversationId, senderId, receiverId, content);

            // Broadcast to all members in the conversation group
            await Clients
                .Group(GroupName(conversationId))
                .SendAsync("ReceiveMessage", messageDto);
        }
    }
}