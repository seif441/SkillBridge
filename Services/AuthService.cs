using Microsoft.IdentityModel.Tokens;
using SkillBridge.Domain.DTOs;
using SkillBridge.Domain.DTOs.Auth;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Reflection.Metadata.Ecma335;
using System.Security.Claims;
using System.Text;

namespace SkillBridge.Services
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _repo;
        private readonly IConfiguration _config;

        public AuthService(IAuthRepository repo, IConfiguration config)
        {
            _repo = repo;
            _config = config;
        }

        public async Task<bool> UserExists(string email) => await _repo.UserExists(email);

        public async Task<AuthResponseDto> RegisterProvider(ServiceProviderRegisterDTO dto)
        {
            var provider = new Provider
            {
                Email = dto.Email.ToLower(),
                Name = dto.Name,
                PortfolioUrl = dto.PortfolioUrl,
                Role = UserRole.ServiceProvider,
                Status = SPStatus.Pending
            };


            var createdUser = await _repo.Register(provider, dto.password);
            return new AuthResponseDto
            {
                Message = "Registration submitted successfully. Waiting for admin approval."
            };
            
        }

        public async Task<AuthResponseDto> RegisterClient(RegisterDto dto)
        {
            var client = new Client
            {
                Email = dto.Email.ToLower(),
                Name = dto.Name,
                Role = UserRole.Client
            };

            var createdUser = await _repo.Register(client, dto.password);
            return PrepareAuthResponse(createdUser);
        }

        public async Task<AuthResponseDto> Login(LoginDto dto)
        {
            var user = await _repo.Login(dto.Email.ToLower(), dto.Password);
            if (user == null) return null!;
            if (user is Provider provider)
            { 
                    if (provider.Status == SPStatus.Pending)
                    {
                        throw new Exception("Admin needs to accept you first");
                    }
                    if (provider.Status == SPStatus.Rejected)
                    {
                        throw new Exception("Admin rejected you");

                    }
                
            }
            return PrepareAuthResponse(user);
        }


        private AuthResponseDto PrepareAuthResponse(User user)
        {
            return new AuthResponseDto
            {
                Token = CreateToken(user),
                Email = user.Email,
                Role = user.Role.ToString(),
                Message="logged Succesfully"
            };
        }

        private string CreateToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.ID.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8
                .GetBytes(_config.GetSection("AppSettings:Token").Value!));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.Now.AddDays(1),
                SigningCredentials = creds
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);

            return tokenHandler.WriteToken(token);
        }
    }
}