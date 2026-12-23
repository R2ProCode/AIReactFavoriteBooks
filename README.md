# BookShelf

A full-stack book discovery and favorites application built with React, ASP.NET Core, and Entity Framework Core. Search the external books API, save books to your personal shelf, and keep notes on them.

## Features

- Search books by title, author, or keyword
- View book covers, authors, and page counts
- Sign up, log in, and log out
- Add or remove favorites when signed in
- Add, edit, and show personal notes on favorite books
- Responsive interface with keyboard focus states and loading indicators

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, React Router, Vite, Bootstrap |
| Backend | ASP.NET Core, C# |
| Data | Entity Framework Core, SQL Server |
| Authentication | HTTP-only authentication cookies, ASP.NET Core password hashing |
| Book search | [Books API](http://books-api.lit-projects.com/books/search?query=harry%20potter) |

## Prerequisites

- .NET 9 SDK
- Node.js and npm
- SQL Server or SQL Server Express
- Network access to the books API and cover image hosts such as `covers.openlibrary.org`

## Getting started

1. Clone this repository and open the solution folder.
2. Ensure the existing `ConStr` connection string in the Web project's development configuration points to an accessible SQL Server database. You can also supply it through the `ConnectionStrings__ConStr` environment variable. Keep credentials out of source control.
3. Install frontend dependencies from the solution root.

   ```powershell
   cd AIReactFavoriteBooks.Web/ClientApp
   npm ci
   cd ..
   ```

4. Start the backend from the Web project directory.

   ```powershell
   dotnet run
   ```

   In Development, the backend also starts Vite. EF Core applies the included migration at startup, so the database account needs permission to create the schema.

5. Open [http://localhost:3000](http://localhost:3000). The checked-in launch profile runs the backend at [http://localhost:5171](http://localhost:5171), and Vite proxies `/api` requests to that address.

## Project structure

```text
AIReactFavoriteBooks.sln
AIReactFavoriteBooks.Data/
  AIReactFavoriteBooksDataContext.cs
  Entities.cs
  AppUserRepository.cs
  FavoriteBookRepository.cs
  Migrations/
AIReactFavoriteBooks.Web/
  Controllers/
  Models/
  ClientApp/
    src/
      components/
      Pages/
      Styles/
  Program.cs
```

## API routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/books/search?query=...` | Search the external book catalog |
| POST | `/api/account/signup` | Create an account and sign in |
| POST | `/api/account/login` | Sign in |
| GET | `/api/account/me` | Get the current account |
| POST | `/api/account/logout` | Sign out |
| GET | `/api/favorites` | List the signed-in user's favorites |
| POST | `/api/favorites` | Add a favorite |
| PUT | `/api/favorites/{id}/note` | Save or clear a note |
| DELETE | `/api/favorites/{id}` | Remove a favorite |

Favorite routes require authentication. Write requests must include the `X-Requested-With: XMLHttpRequest` header. The React API helper adds it automatically.

## Build

From the solution root:

```powershell
dotnet build
cd AIReactFavoriteBooks.Web/ClientApp
npm run build
```

## Troubleshooting

- **Database connection fails:** Check SQL Server availability, the connection string, and database permissions.
- **Search fails:** Check access to `books-api.lit-projects.com` and that the backend is running on the configured port.
- **Covers do not appear:** Check whether your browser or network filter allows `covers.openlibrary.org`. The UI displays a fallback when an image fails to load.
- **Port 3000 is busy:** Stop the other process using that port before starting the app.
