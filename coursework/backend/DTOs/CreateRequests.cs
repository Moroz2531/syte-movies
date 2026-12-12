namespace backend.DTOs;

public record CreateMovieRequest(
    string Title, 
    IFormFile Poster, 
    IFormFile Description, 
    IFormFile? Video);

public record CreateSerialRequest(
    string Title,
    IFormFile Poster,
    IFormFile Description);
