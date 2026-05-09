using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Models;

using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

public partial class Order
{
    public int Id { get; set; }

    [ForeignKey("Client")]
    public int ClientId { get; set; }

    public int ServiceId { get; set; }

    public OrderStatus Status { get; set; } = OrderStatus.Pending;

    public string? RequirementsNote { get; set; }

    public DateOnly? Deadline { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? AcceptedAt { get; set; }

    public DateTime? CompletedAt { get; set; }

    public virtual Client Client { get; set; } = null!;

    public virtual Rating? Rating { get; set; }

    public virtual Service Service { get; set; } = null!;

}
