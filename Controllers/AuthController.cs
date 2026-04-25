using Microsoft.AspNetCore.Mvc;
using SkillBridge.Domain.DTOs.Auth;
using SkillBridge.Domain.Interfaces.IService;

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

        [HttpPost("register/client")]
        public async Task<IActionResult> RegisterClient(RegisterClientDto dto)
        {
            var result = await _authService.RegisterClientAsync(dto);
            if (!result.IsSuccess)
            {
                return BadRequest(result);
            }
            return Ok(result);
        }

        [HttpPost("register/service-provider")]
        public async Task<IActionResult> RegisterServiceProvider(RegisterServiceProviderDto dto)
        {
            var result = await _authService.RegisterServiceProviderAsync(dto);
            if (!result.IsSuccess)
            {
                return BadRequest(result);
            }
            return Ok(result);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var result = await _authService.LoginAsync(dto);
            if (!result.IsSuccess)
            {
                return Unauthorized(result);
            }
            return Ok(result);
        }
    }
}
