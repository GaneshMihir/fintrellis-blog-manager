using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Backend.Models;
using Backend.Dtos;

namespace Backend.Tests;

public class PostApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public PostApiTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task Create_Then_Get_Post_Works()
    {
        var client = _factory.CreateClient();
        var dto = new CreatePostDto { Title = "Test Title", Content = "Hello world" };

        var createResp = await client.PostAsJsonAsync("/api/posts", dto);
        createResp.EnsureSuccessStatusCode();

        var list = await client.GetFromJsonAsync<List<Post>>("/api/posts");
        Assert.NotNull(list);
        Assert.Contains(list!, p => p.Title == "Test Title");
    }
}