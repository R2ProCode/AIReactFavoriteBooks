using AIReactFavoriteBooks.Data;
using AIReactFavoriteBooks.Web.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AIReactFavoriteBooks.Web.Controllers;

[ApiController, Authorize, Route("api/favorites")]
public class FavoritesController(FavoriteBookRepository favorites) : ControllerBase
{
    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    private static object View(FavoriteBook b) => new {
        b.Id, b.OpenLibraryId, b.Title, b.Author, b.PageCount, b.CoverUrl, b.Note
    };

    [HttpGet]
    public async Task<IActionResult> List() => Ok((await favorites.List(UserId)).Select(View));

    [HttpPost]
    public async Task<IActionResult> Add(FavoriteRequest request)
    {
        if (await favorites.FindByWork(UserId, request.OpenLibraryId) != null)
            return Conflict(new { message = "This book is already a favorite." });
        var book = new FavoriteBook {
            AppUserId = UserId, OpenLibraryId = request.OpenLibraryId, Title = request.Title,
            Author = request.Author ?? "", PageCount = request.PageCount, CoverUrl = request.CoverUrl
        };
        try { await favorites.Add(book); }
        catch (DbUpdateException) { return Conflict(new { message = "Could not add this favorite." }); }
        return Ok(View(book));
    }

    [HttpPut("{id:int}/note")]
    public async Task<IActionResult> Note(int id, NoteRequest request)
    {
        var book = await favorites.Find(UserId, id);
        if (book == null) return NotFound();
        book.Note = string.IsNullOrWhiteSpace(request.Note) ? null : request.Note.Trim();
        await favorites.Save();
        return Ok(View(book));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var book = await favorites.Find(UserId, id);
        if (book == null) return NotFound();
        await favorites.Delete(book);
        return NoContent();
    }
}
