using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.Models;
using Backend.Dtos;
using Backend.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection") ?? "Data Source=app.db"));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<IPostService, PostService>();

builder.Services.AddCors(opt => {
    opt.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseCors();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapGet("/", () => Results.Redirect("/swagger"));

app.MapGroup("/api/posts").MapPostsApi();

app.Run();

public static class PostsApi
{
    public static RouteGroupBuilder MapPostsApi(this RouteGroupBuilder group)
    {
        group.WithTags("Posts");

        group.MapGet("/", async ([FromServices] IPostService svc) => Results.Ok(await svc.GetAllAsync()));

        group.MapGet("/{id:int}", async (int id, [FromServices] IPostService svc) =>
        {
            var item = await svc.GetByIdAsync(id);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreatePostDto dto, [FromServices] IPostService svc) =>
        {
            var created = await svc.CreateAsync(dto);
            return Results.Created($"/api/posts/{created.Id}", created);
        });

        group.MapPut("/{id:int}", async (int id, [FromBody] UpdatePostDto dto, [FromServices] IPostService svc) =>
        {
            var updated = await svc.UpdateAsync(id, dto);
            return updated is null ? Results.NotFound() : Results.Ok(updated);
        });

        group.MapDelete("/{id:int}", async (int id, [FromServices] IPostService svc) =>
        {
            var deleted = await svc.DeleteAsync(id);
            return deleted ? Results.NoContent() : Results.NotFound();
        });

        return group;
    }
}