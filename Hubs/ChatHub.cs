using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Models;
using System.Security.Claims;

namespace SkillBridge.Hubs
{
    [Authorize]
    public class ChatHub : Hub
    {
        private readonly IRepository<Message> _messageRepo;
        private readonly IRepository<Order> _orderRepo;

        public ChatHub(IRepository<Message> messageRepo, IRepository<Order> orderRepo)
        {
            _messageRepo = messageRepo;
            _orderRepo = orderRepo;
        }

        public async Task JoinOrderRoom(int orderId)
        {
            var userId = int.Parse(Context.UserIdentifier!);

            var order = await _orderRepo.GetOneAsyncInclude(
                o => o.Id == orderId,
                o => o.Service 
            );

            if (order == null) throw new HubException("Order not found");

            bool isClient = order.ClientId == userId;
            bool isProvider = order.Service.ServiceProviderId == userId;

            if (!isClient && !isProvider)
            {
                throw new HubException("You are not authorized to join this chat.");
            }

            await Groups.AddToGroupAsync(Context.ConnectionId, $"order-{orderId}");
        }

        public async Task SendMessage(int orderId, int receiverId, string content)
        {
            var senderId = int.Parse(Context.UserIdentifier!);

            var message = new Message
            {
                SenderId = senderId,
                ReceiverId = receiverId,
                OrderId = orderId,
                Content = content,
                CreatedAt = DateTime.UtcNow,
                IsRead = false
            };

            await _messageRepo.AddAsync(message);

            await Clients.Group($"order-{orderId}").SendAsync("ReceiveMessage", new
            {
                message.Id,
                message.Content,
                message.SenderId,
                message.ReceiverId,
                message.OrderId,
                message.CreatedAt
            });
        }
    }
}