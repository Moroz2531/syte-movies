namespace backend.Models;

public class Serial(int storageId, string name)
{
    public int Id { get; set; }

    public int StorageId { get; private set; } = storageId;

    public string Name { get; private set; } = name;

    public List<Season> Seasons { get; private set; } = [];
}
