using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

namespace AIReactFavoriteBooks.Web.Controllers;

[ApiController, Route("api/books")]
public class BooksController(IHttpClientFactory clients) : ControllerBase
{
    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] string? query, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(query) || query.Length > 300)
            return BadRequest(new { message = "Enter a search term of up to 300 characters." });
        try
        {
            var client = clients.CreateClient("Books");
            using var response = await client.GetAsync("books/search?query=" + Uri.EscapeDataString(query.Trim()), cancellationToken);
            if (!response.IsSuccessStatusCode) return StatusCode(502, new { message = "The book service is unavailable." });
            using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
            var books = await JsonDocument.ParseAsync(stream, cancellationToken: cancellationToken);
            using (books)
            {
                if (books.RootElement.ValueKind != JsonValueKind.Array)
                    return StatusCode(502, new { message = "Unexpected book service response." });
                return Ok(books.RootElement.Clone());
            }
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException)
        {
            return StatusCode(502, new { message = "The book service is unavailable." });
        }
    }
}
