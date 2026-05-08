using System;
using System.Collections.Generic;
using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.Models;
public class Provider : User
{
    public string Bio { get; set; } = string.Empty;
    public string? PortfolioUrl { get; set; }
    public decimal TotalEarnings { get; set; }
    public SPStatus Status { get; set; }
    public virtual ICollection<Service> Services { get; set; } = new List<Service>();

}
