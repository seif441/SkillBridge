using Microsoft.EntityFrameworkCore;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Services
{
    public class ConversationService : IConversationService
    {
        private readonly IRepository<Conversation> _conversationRepo;
        private readonly IRepository<Message> _messageRepo;

        public ConversationService(
            IRepository<Conversation> conversationRepo,
            IRepository<Message> messageRepo)
        {
            _conversationRepo = conversationRepo;
            _messageRepo = messageRepo;
        }

        /// <inheritdoc/>
        public async Task<ConversationDto> GetOrCreateConversationAsync(int clientId, int providerId)
        {
            // Try to find existing conversation between this client and provider
            var existing = await _conversationRepo.GetOneAsyncInclude(
                c => c.ClientId == clientId && c.ProviderId == providerId,
                c => c.Client,
                c => c.Provider
            );

            if (existing != null)
                return MapToDto(existing);

            // Create a new conversation
            var conversation = new Conversation
            {
                ClientId = clientId,
                ProviderId = providerId,
                CreatedAt = DateTime.UtcNow
            };

            await _conversationRepo.AddAsync(conversation);

            // Reload with navigation properties
            var created = await _conversationRepo.GetOneAsyncInclude(
                c => c.Id == conversation.Id,
                c => c.Client,
                c => c.Provider
            );

            return MapToDto(created!);
        }

        /// <inheritdoc/>
        public async Task<IEnumerable<ConversationDto>> GetUserConversationsAsync(int userId)
        {
            var conversations = await _conversationRepo.GetAllAsyncInclude(
                c => c.ClientId == userId || c.ProviderId == userId,
                c => c.Client,
                c => c.Provider
            );

            return conversations
                .OrderByDescending(c => c.CreatedAt)
                .Select(MapToDto);
        }

        /// <inheritdoc/>
        public async Task<IEnumerable<MessageDto>> GetMessagesByConversationAsync(
            int conversationId, int requestingUserId)
        {
            await ValidateMemberAsync(conversationId, requestingUserId);

            var messages = await _messageRepo.GetAllAsyncInclude(
                m => m.ConversationId == conversationId
            );

            return messages
                .OrderBy(m => m.CreatedAt)
                .Select(MapMessageToDto);
        }

        /// <inheritdoc/>
        public async Task<MessageDto> SaveMessageAsync(
            int conversationId, int senderId, int receiverId, string content)
        {
            var message = new Message
            {
                ConversationId = conversationId,
                SenderId = senderId,
                ReceiverId = receiverId,
                Content = content,
                IsRead = false,
                CreatedAt = DateTime.UtcNow
            };

            await _messageRepo.AddAsync(message);
            return MapMessageToDto(message);
        }

        /// <inheritdoc/>
        public async Task ValidateMemberAsync(int conversationId, int userId)
        {
            var conversation = await _conversationRepo.GetByIdAsync(conversationId);

            if (conversation == null)
                throw new KeyNotFoundException($"Conversation {conversationId} not found.");

            if (conversation.ClientId != userId && conversation.ProviderId != userId)
                throw new UnauthorizedAccessException(
                    "You are not a member of this conversation.");
        }

        // ── Private Mappers ──────────────────────────────────────────────────

        private static ConversationDto MapToDto(Conversation c) => new()
        {
            Id = c.Id,
            ClientId = c.ClientId,
            ClientName = c.Client?.Name ?? string.Empty,
            ProviderId = c.ProviderId,
            ProviderName = c.Provider?.Name ?? string.Empty,
            CreatedAt = c.CreatedAt
        };

        private static MessageDto MapMessageToDto(Message m) => new()
        {
            Id = m.Id,
            ConversationId = m.ConversationId,
            SenderId = m.SenderId,
            ReceiverId = m.ReceiverId,
            Content = m.Content,
            IsRead = m.IsRead,
            CreatedAt = m.CreatedAt,
            SeenAt = m.SeenAt
        };
    }
}
