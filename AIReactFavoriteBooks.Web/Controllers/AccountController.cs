using AIReactFavoriteBooks.Data;
using AIReactFavoriteBooks.Web.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AIReactFavoriteBooks.Web.Controllers;

[ApiController, Route("api/account")]
public class AccountController(AppUserRepository users, IPasswordHasher<AppUser> hasher) : ControllerBase
{
    [HttpGet("me")]
    public IActionResult Me() => User.Identity?.IsAuthenticated == true
        ? Ok(new { email = User.Identity.Name }) : Unauthorized();

    [HttpPost("signup")]
    public async Task<IActionResult> Signup(AccountRequest request)
    {
        var email = request.Email.Trim();
        if (await users.FindByEmail(email) != null) return Conflict(new { message = "Email is already registered." });
        var user = new AppUser { Email = email, NormalizedEmail = email.ToUpperInvariant() };
        user.PasswordHash = hasher.HashPassword(user, request.Password);
        try { await users.Add(user); }
        catch (DbUpdateException) { return Conflict(new { message = "Could not register this email." }); }
        await SignInUser(user);
        return Ok(new { email = user.Email });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(AccountRequest request)
    {
        var user = await users.FindByEmail(request.Email);
        if (user == null || hasher.VerifyHashedPassword(user, user.PasswordHash, request.Password) == PasswordVerificationResult.Failed)
            return Unauthorized(new { message = "Invalid email or password." });
        await SignInUser(user);
        return Ok(new { email = user.Email });
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return NoContent();
    }

    private Task SignInUser(AppUser user)
    {
        var identity = new ClaimsIdentity(new[] {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Email)
        }, CookieAuthenticationDefaults.AuthenticationScheme);
        return HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(identity));
    }
}
