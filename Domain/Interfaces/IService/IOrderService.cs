using SkillBridge.Domain.DTOs;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IOrderService
    {
        Task<IEnumerable<OrderDto>> GetOrdersByServiceIdAsync(int serviceId);
        Task<IEnumerable<OrderDto>> GetOrdersByCustomerIdAsync(int customerId);
        Task CompleteOrderAsync(int orderId);
        Task CancelOrderAsync(int orderId);

    }
}
