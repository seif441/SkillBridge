using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;


namespace SkillBridge.Services
{
    public class OrderService : IOrderService
    {
        private readonly IRepository<Order> _Repo;
        public OrderService(IRepository<Order> Repo)
        {
            _Repo = Repo;
        }
        public async Task CancelOrderAsync(int orderId)
        {
            var order = await _Repo.GetByIdAsync(orderId);
            if (order == null) {
                throw new Exception($"Order with ID {orderId} not found.");
            }
            order.Status = OrderStatus.Cancelled;
            await _Repo.UpdateAsync(order);
        }

        public async Task CompleteOrderAsync(int orderId)
        {
            var order = await _Repo.GetByIdAsync(orderId);
            if (order == null) {
                throw new Exception($"Order with ID {orderId} not found.");
            }
            order.Status = OrderStatus.Completed;
            await _Repo.UpdateAsync(order);
        }

        public async Task<IEnumerable<OrderDto>> GetOrdersByCustomerIdAsync(int customerId)
        {
            var orders = await _Repo.GetAllAsyncInclude(
                o => o.ClientId == customerId
            );

            return orders.Select(o => new OrderDto
            {
                //ClientId = o.ClientId,
                //ServiceId = o.ServiceId,
                //Status = o.Status,
                RequirementsNote = o.RequirementsNote,
                Deadline = o.Deadline,
                //CreatedAt = o.CreatedAt,
                //AcceptedAt = o.AcceptedAt,
                //CompletedAt = o.CompletedAt
            }).ToList();
        }


        public async Task<IEnumerable<OrderDto>> GetOrdersByServiceIdAsync(int serviceId)
        {
            var orders = await _Repo.GetAllAsyncInclude(
                o => o.ServiceId == serviceId
            );

            return orders.Select(o => new OrderDto
            {
                //ClientId = o.ClientId,
                //ServiceId = o.ServiceId,
                //Status = o.Status,
                RequirementsNote = o.RequirementsNote,
                Deadline = o.Deadline,
                //CreatedAt = o.CreatedAt,
                //AcceptedAt = o.AcceptedAt,
                //CompletedAt = o.CompletedAt
            }).ToList();
        }
    }
}
