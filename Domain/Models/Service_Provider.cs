using System;
using System.Collections.Generic;
using SkillBridge.Domain.Enums;

namespace SkillBridge.Domain.Models;
public class Service_Provider
{
    public int Id { get; set; }
    public string Bio { get; set; }
    public string? PortfolioUrl { get; set; }
    public decimal TotalEarnings { get; set; }
    public DateTime CreatedAt { get; set; }
    public SPStatus Status { get; set; }
    public virtual User user { get; set; } = null!;
    public virtual ICollection<Service> Services { get; set; } = new List<Service>();

}
