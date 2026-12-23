using Microsoft.EntityFrameworkCore;

namespace AIReactFavoriteBooks.Data;

public class FavoriteBookRepository(AIReactFavoriteBooksDataContext db)
{
    public Task<List<FavoriteBook>> List(int userId) =>
        db.FavoriteBooks.Where(b => b.AppUserId == userId).OrderByDescending(b => b.Id).ToListAsync();

    public Task<FavoriteBook?> Find(int userId, int id) =>
        db.FavoriteBooks.SingleOrDefaultAsync(b => b.AppUserId == userId && b.Id == id);

    public Task<FavoriteBook?> FindByWork(int userId, string workId) =>
        db.FavoriteBooks.SingleOrDefaultAsync(b => b.AppUserId == userId && b.OpenLibraryId == workId);

    public async Task Add(FavoriteBook book)
    {
        db.FavoriteBooks.Add(book);
        await db.SaveChangesAsync();
    }

    public Task Save() => db.SaveChangesAsync();

    public async Task Delete(FavoriteBook book)
    {
        db.FavoriteBooks.Remove(book);
        await db.SaveChangesAsync();
    }
}
