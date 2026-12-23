using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AIReactFavoriteBooks.Data;

public class AIReactFavoriteBooksDataContextFactory : IDesignTimeDbContextFactory<AIReactFavoriteBooksDataContext>
{
    public AIReactFavoriteBooksDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}AIReactFavoriteBooks.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        return new AIReactFavoriteBooksDataContext(config.GetConnectionString("ConStr"));
    }
}