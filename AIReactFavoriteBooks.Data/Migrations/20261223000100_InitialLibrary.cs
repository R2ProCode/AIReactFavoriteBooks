using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

namespace AIReactFavoriteBooks.Data.Migrations;

[DbContext(typeof(AIReactFavoriteBooksDataContext))]
[Migration("20261223000100_InitialLibrary")]
public class InitialLibrary : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "AppUsers",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                Email = table.Column<string>(type: "nvarchar(254)", maxLength: 254, nullable: false),
                NormalizedEmail = table.Column<string>(type: "nvarchar(254)", maxLength: 254, nullable: false),
                PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table => table.PrimaryKey("PK_AppUsers", x => x.Id));
        migrationBuilder.CreateTable(
            name: "FavoriteBooks",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false).Annotation("SqlServer:Identity", "1, 1"),
                AppUserId = table.Column<int>(type: "int", nullable: false),
                OpenLibraryId = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                Title = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                Author = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                PageCount = table.Column<int>(type: "int", nullable: true),
                CoverUrl = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                Note = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_FavoriteBooks", x => x.Id);
                table.ForeignKey("FK_FavoriteBooks_AppUsers_AppUserId", x => x.AppUserId,
                    "AppUsers", "Id", onDelete: ReferentialAction.Restrict);
            });
        migrationBuilder.CreateIndex("IX_AppUsers_NormalizedEmail", "AppUsers", "NormalizedEmail", unique: true);
        migrationBuilder.CreateIndex("IX_FavoriteBooks_AppUserId_OpenLibraryId", "FavoriteBooks",
            new[] { "AppUserId", "OpenLibraryId" }, unique: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable("FavoriteBooks");
        migrationBuilder.DropTable("AppUsers");
    }
}
