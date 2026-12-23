using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace AIReactFavoriteBooks.Data;

public class AppUser
{
    public int Id { get; set; }
    [MaxLength(254)] public string Email { get; set; } = "";
    [MaxLength(254)] public string NormalizedEmail { get; set; } = "";
    [JsonIgnore] public string PasswordHash { get; set; } = "";
}

public class FavoriteBook
{
    public int Id { get; set; }
    public int AppUserId { get; set; }
    [MaxLength(200)] public string OpenLibraryId { get; set; } = "";
    [MaxLength(500)] public string Title { get; set; } = "";
    [MaxLength(500)] public string Author { get; set; } = "";
    public int? PageCount { get; set; }
    [MaxLength(2000)] public string? CoverUrl { get; set; }
    [MaxLength(4000)] public string? Note { get; set; }
}
