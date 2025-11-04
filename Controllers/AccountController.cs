using httponly.DTOs;
using httponly.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace httponly.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly List<User> _users;

        public AccountController()
        {
            // Usuarios de ejemplo
            _users = new List<User>
            {
                new User { Id = 1, Username = "david", Password = "123", Role = "usuario" },
                new User { Id = 2, Username = "xian", Password = "123", Role = "master" }
            };
        }

        // ---------------- LOGIN ----------------
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModelDTO model)
        {
            var user = _users.FirstOrDefault(u => u.Username == model.Username && u.Password == model.Password);
            if (user == null) return Unauthorized();

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var claimsIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(claimsIdentity)
            );

            return Ok(new { message = "Login exitoso", role = user.Role });
        }

        // ---------------- LOGOUT ----------------
        [HttpPost("logout")]
        [Authorize]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return Ok(new { message = "Logout exitoso" });
        }

        // ---------------- CHECK SESSION ----------------
        [HttpGet("checksession")]
        [Authorize]
        public IActionResult CheckSession()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var role = User.FindFirst(ClaimTypes.Role)?.Value;

            return Ok(new { userId, role });
        }

        // ---------------- ENDPOINTS PROTEGIDOS ----------------

        // Solo usuarios
        [HttpGet("datos-usuario")]
        [Authorize(Roles = "usuario")]
        public IActionResult DatosUsuario()
        {
            return Ok(new { message = "Datos solo para usuarios" });
        }

        // Solo master
        [HttpGet("datos-master")]
        [Authorize(Roles = "master")]
        public IActionResult DatosMaster()
        {
            return Ok(new { message = "Datos solo para master" });
        }

        // Ping para probar conexión
        [HttpGet("ping")]
        public IActionResult Ping()
        {
            return Ok(new { message = "Backend conectado correctamente" });
        }

        [HttpGet("datos-secreto")]
        [Authorize] // Solo accesible si la cookie es válida
        public IActionResult DatosSecreto()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var role = User.FindFirst(ClaimTypes.Role)?.Value;

            return Ok(new
            {
                mensaje = "Este es un dato secreto solo para usuarios logueados",
                userId,
                role
            });
        }
    }
}
