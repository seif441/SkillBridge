using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Interfaces.IService
{
    public interface IRating
    {
       Task <decimal> CalculateAvgScore(int serviceID);
    }
}
