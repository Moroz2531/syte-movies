namespace backend.DTOs;

public record UploadVideoRequest(int Id, IFormFile Video);

public record UpdateInfoSerialRequest(int Id, CreateSerialRequest Info);
