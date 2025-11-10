using System.ComponentModel.DataAnnotations;

namespace Backend.Dtos
{
    public class CreatePostDto
    {
        [Required, MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        public bool Published { get; set; } = true;
    }
}