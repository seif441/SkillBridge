using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using SkillBridge.Domain.DTOs.Auth;
using SkillBridge.Domain.Enums;
using SkillBridge.Domain.Interfaces.IRepository;
using SkillBridge.Domain.Interfaces.IService;
using SkillBridge.Domain.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace SkillBridge.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly IConfiguration _configuration;
        private readonly PasswordHasher<User> _passwordHasher;

        public AuthService(IUserRepository userRepository, IConfiguration configuration)
        {
            _userRepository = userRepository;
            _configuration = configuration;
            _passwordHasher = new PasswordHasher<User>();
        }

        public async Task<AuthResponseDto> RegisterClientAsync(RegisterClientDto dto)
        {
            if (await _userRepository.ExistsAsync(dto.Email))
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Email already in use."
                };
            }

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Role = UserRole.Client,
                Client = new Client()
            };

            return await CompleteRegistrationAsync(user, dto.Password);
        }

        public async Task<AuthResponseDto> RegisterServiceProviderAsync(RegisterServiceProviderDto dto)
        {
            if (await _userRepository.ExistsAsync(dto.Email))
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Email already in use."
                };
            }

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Role = UserRole.ServiceProvider,
                ServiceProvider = new Service_Provider 
                { 
                    Bio = dto.Bio,
                    PortfolioUrl = dto.PortfolioUrl
                }
            };

            return await CompleteRegistrationAsync(user, dto.Password);
        }

        private async Task<AuthResponseDto> CompleteRegistrationAsync(User user, string password)
        {
            user.Password = _passwordHasher.HashPassword(user, password);
            await _userRepository.AddUserAsync(user);

            var token = GenerateJwtToken(user);

            return new AuthResponseDto
            {
                IsSuccess = true,
                Message = "User registered successfully",
                Token = token,
                UserDetails = new UserDetailsDto
                {
                    Id = user.Id,
                    Fullname = $"{user.FirstName} {user.LastName}",
                    Email = user.Email,
                    Role = user.Role
                }
            };
        }

        public async Task<AuthResponseDto> LoginAsync(LoginDto dto)
        {
            var user = await _userRepository.GetByEmailAsync(dto.Email);

            if (user == null)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Invalid email or password."
                };
            }

            PasswordVerificationResult result;
            try
            {
                result = _passwordHasher.VerifyHashedPassword(user, user.Password, dto.Password);
            }
            catch (FormatException)
            {
                // Fallback: If the password in the database is not hashed (e.g., from before we added hashing),
                // we catch the FormatException and do a plain-text comparison.
                if (user.Password == dto.Password)
                {
                    result = PasswordVerificationResult.Success;
                }
                else
                {
                    result = PasswordVerificationResult.Failed;
                }
            }

            if (result == PasswordVerificationResult.Failed)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Invalid email or password."
                };
            }

            var token = GenerateJwtToken(user);

            return new AuthResponseDto
            {
                IsSuccess = true,
                Message = "Login successful",
                Token = token,
                UserDetails = new UserDetailsDto
                {
                    Id = user.Id,
                    Fullname = user.Fullname,
                    Email = user.Email,
                    Role = user.Role
                }
            };
        }

        private string GenerateJwtToken(User user)
        {
            var keyStr = _configuration["JWT:SecretKey"];
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyStr!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:issuer"],
                audience: _configuration["JWT:audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
