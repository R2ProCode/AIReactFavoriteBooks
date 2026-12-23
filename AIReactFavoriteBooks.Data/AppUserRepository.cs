using Microsoft.EntityFrameworkCore;

namespace AIReactFavoriteBooks.Data;

public class AppUserRepository(AIReactFavoriteBooksDataContext db)
{
    public Task<AppUser?> FindByEmail(string email) =>
        db.AppUsers.SingleOrDefaultAsync(u => u.NormalizedEmail == email.Trim().ToUpperInvariant());

    public async Task Add(AppUser user)
    {
        db.AppUsers.Add(user);
        await db.SaveChangesAsync();
    }
}
