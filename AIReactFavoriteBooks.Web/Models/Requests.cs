using System.ComponentModel.DataAnnotations;

namespace AIReactFavoriteBooks.Web.Models;

public class AccountRequest
{
    [Required, EmailAddress, MaxLength(254)] public string Email { get; set; } = "";
    [Required, MinLength(8), MaxLength(128)] public string Password { get; set; } = "";
}

public class FavoriteRequest
{
    [Required, RegularExpression(@"^/works/OL[0-9]+W$"), MaxLength(200)] public string OpenLibraryId { get; set; } = "";
    [Required, MaxLength(500)] public string Title { get; set; } = "";
    [MaxLength(500)] public string? Author { get; set; }
    [Range(0, int.MaxValue)] public int? PageCount { get; set; }
    [Url, MaxLength(2000)] public string? CoverUrl { get; set; }
}

public class NoteRequest
{
    [MaxLength(4000)] public string? Note { get; set; }
}
