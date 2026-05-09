using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using SkillBridge.Domain.Models;

namespace SkillBridge.Domain.Models;

public partial class Category
{
    [Key]
    public int CategoryId { get; set; }

    [Required]
    [StringLength(25)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [StringLength(50)]
    public string Slug { get; set; } = string.Empty ;

    public string? IconUrl { get; set; }

    public virtual ICollection<Service> Services { get; set; } = new List<Service>();
}