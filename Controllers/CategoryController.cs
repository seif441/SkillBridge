using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Models;
using SkillBridge.Domain.Interfaces.IService;
using Microsoft.EntityFrameworkCore;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ICategoryService _service;

        public CategoryController(ICategoryService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);

            if (result == null)
                return NotFound();

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CategoryDto dto)
        {
            await _service.CreateAsync(dto);
            return Ok("Created Successfully");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, CategoryDto dto)
        {
            await _service.UpdateAsync(id, dto);
            return Ok("Updated Successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);
            return Ok("Deleted Successfully");
        }
        [HttpGet("with-services")]
        public async Task<IActionResult> GetAllWithServices()
        {
            var result = await _service.GetAllWithServicesAsync();
            return Ok(result);
        }

        [HttpGet("{id}/with-services")]
        public async Task<IActionResult> GetByIdWithServices(int id)
        {
            var result = await _service.GetByIdWithServicesAsync(id);

            if (result == null)
                return NotFound();

            return Ok(result);
        }

    }
}