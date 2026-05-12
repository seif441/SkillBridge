using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace SkillBridge.Helpers
{
    public class CustomerUserIdProvider : IUserIdProvider
    {
        public string? GetUserId(HubConnectionContext connection)
        {
            return connection.User?
                .FindFirst(ClaimTypes.NameIdentifier)?
                .Value!;
        }
    }
}
