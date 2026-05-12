using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.DTOs.Auth;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;

namespace SkillBridge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto loginDto)
        {
            try
            {
                var response = await _authService.Login(loginDto);
                if (response == null) return Unauthorized("Invalid Email or Password");
                return Ok(response);
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }

        }

        [HttpPost("register/provider")]
        public async Task<IActionResult> RegisterProvider(ServiceProviderRegisterDTO dto)
        {
             
            if (await _authService.UserExists(dto.Email)) return BadRequest("Email exists");
            try
            {
                var response = await _authService.RegisterProvider(dto);
                return Ok(response);
            }

            catch (Exception ex)
            {
                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }

        [HttpPost("register/client")]
        public async Task<IActionResult> RegisterClient(RegisterDto dto)
        {
            if (await _authService.UserExists(dto.Email)) return BadRequest("Email exists");
            try
            {
                var response = await _authService.RegisterClient(dto);
                return Ok(response);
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
