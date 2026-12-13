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

public record CreateSeasonRequest(
    int SerialId,
    int SeasonNumber,
    string? Title,
    IFormFile? Icon,
    IFormFile? Description);

public record CreateEpisodeRequest(
    int SeasonId,
    int EpisodeNumber,
    string Title,
    IFormFile? Description,
    IFormFile? Video);
