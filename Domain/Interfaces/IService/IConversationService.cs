using SkillBridge.Domain.DTOs;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IConversationService
    {
        /// <summary>
        /// Gets an existing conversation between client and provider,
        /// or creates a new one if none exists.
        /// </summary>
        Task<ConversationDto> GetOrCreateConversationAsync(int clientId, int providerId);

        /// <summary>
        /// Returns all conversations where the user is either the client or provider.
        /// </summary>
        Task<IEnumerable<ConversationDto>> GetUserConversationsAsync(int userId);

        /// <summary>
        /// Returns all messages for a conversation.
        /// Throws if the requesting user is not a member.
        /// </summary>
        Task<IEnumerable<MessageDto>> GetMessagesByConversationAsync(int conversationId, int requestingUserId);

        /// <summary>
        /// Persists a new message to the database and returns the saved DTO.
        /// </summary>
        Task<MessageDto> SaveMessageAsync(int conversationId, int senderId, int receiverId, string content);

        /// <summary>
        /// Validates that userId is a member (client or provider) of the conversation.
        /// Throws UnauthorizedAccessException if not.
        /// </summary>
        Task ValidateMemberAsync(int conversationId, int userId);
    }
}
