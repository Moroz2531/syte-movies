using backend.Models;

namespace backend.DTOs;

public record SeasonResponse(int Id, int SeasonNumber, string Name);

// желательно еще иконку возвращать)
public record MovieGetResponse(int Id, string Name);

public record SerialGetAllResponse(int Id, string Name);

public record SeasonGetAllResponse(int Id, string Name);

public record SerialGetOneResponse(string Description, List<SeasonGetAllResponse> Seasons);
