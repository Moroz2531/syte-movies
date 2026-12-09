namespace backend.Models;

public class Serials(int storageId, string name, string path)
{
    public int Id { get; set; }

    public int StorageId { get; private set; } = storageId;

    public string Name { get; private set; } = name;

    public string Path { get; private set; } = path;
}
