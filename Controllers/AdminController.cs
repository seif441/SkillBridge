using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly IAdmin _admin;

        public AdminController(IAdmin admin)
        {
            _admin = admin;
        }

        [HttpPut("ApproveService/{serviceId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> ApproveService(int serviceId)
        {
            try
            {
                await _admin.ApproveService(serviceId);
                return Ok("Service approved successfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpPut("RejectService/{serviceId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> RejectService(int serviceId)
        {
            try
            {
                await _admin.RejectService(serviceId);
                return Ok("Service rejected successfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }   
        }


        [HttpPut("RejectProvider/{providerId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> RejectProvider( int providerId)
        {
            try
            {
                await _admin.RejectProvider(providerId);
                return Ok("Provider rejected successfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPut("ApproveProvider/{providerId}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> ApproveProvider(int providerId)
        {
            try
            {
                await _admin.ApproveProvider(providerId);
                return Ok("Provider approved successfully");
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("ServicesCount")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetServiceCount()
        {
            try
            {
                var count = await _admin.GetServiceCount();
                return Ok(count);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpGet("ProvidersCount")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetProviderCount()
        {
            try
            {
                var count = await _admin.GetProviderCount();
                return Ok(count);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpGet("ALLServices")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetALLServices()
        {
            try
            {
                var services = await _admin.GetALLServices();
                return Ok(services);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpGet("ALLProviders")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetALLProviders()
        {
            try
            {
                var providers = await _admin.GetALLProviders();
                return Ok(providers);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
        [HttpGet("ServciesBystatus/{state}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetServiceByStatus(ServiceStatus state)
        {
            try
            {
                var services = await _admin.GetServiceByStatus(state);
                return Ok(services);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpGet("ProvidersBystatus/{state}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetProviderByStatus(SPStatus state)    
        {
            try
            {
                var providers = await _admin.GetProvidersByStatus(state);
                return Ok(providers);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
    }
}
