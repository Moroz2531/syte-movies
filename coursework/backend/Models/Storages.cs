namespace backend.Models;

public class Storages(string name, string path)
{

    public int Id { get; set; }

    public string Name { get; private set; } = name;

    public string Path { get; private set; } = path;
}
