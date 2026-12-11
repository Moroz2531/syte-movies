namespace backend.DTOs;

public record CreateMovieRequest(
    string Title, 
    IFormFile Poster, 
    IFormFile Description, 
    IFormFile? Video);
