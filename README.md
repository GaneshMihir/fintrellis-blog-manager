# Fintrellis Full-Stack Blog Post Manager

A complete reference implementation for the technical assignment.

Tech Stack:
- Backend: .NET 8 Minimal API, EF Core (SQLite), Swagger
- Frontend: React (Vite), React Router
- Tests: xUnit + WebApplicationFactory
- Containerization: Docker + docker-compose

Run locally (no Docker):
1) Backend
   - cd backend
   - dotnet restore
   - dotnet run  (API at http://localhost:8080, Swagger at /swagger)

2) Frontend
   - cd ../frontend
   - npm install
   - copy .env.example to .env and ensure VITE_API_URL=http://localhost:8080
   - npm run dev  (http://localhost:5173)

Run with Docker:
- docker compose up --build
  - Frontend: http://localhost:5173
  - Backend:  http://localhost:8080

API:
- GET    /api/posts
- GET    /api/posts/{id}
- POST   /api/posts
- PUT    /api/posts/{id}
- DELETE /api/posts/{id}

Validation: Title ≤ 200 chars; Title & Content required. Slug auto-generated.
DB: SQLite app.db auto-created.

Tests:
- cd backend.tests && dotnet test

Notes / Improvements:
- Add JWT auth to protect write operations
- Add pagination and search
- Replace EnsureCreated with migrations
- Add CI (GitHub Actions)