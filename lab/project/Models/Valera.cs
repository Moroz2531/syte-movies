using System.Text.Json.Serialization;

namespace web_dotnet.Models;

public class Valera
{
    private int health, mana, tire, cheerful, money;
    private string name;

    public Valera()
    {
        health = 100;
        name = "Valera";
    }

    [JsonConstructor]
    public Valera(string name, int health, int mana, int tire, int cheerful, int money)
    {
        this.name = name;
        this.health = health;
        this.mana = mana;
        this.tire = tire;
        this.cheerful = cheerful;
        this.money = money;
    }

    public int Id { get; private set; }

    [JsonIgnore]
    public int UserId { get; set; }

    [JsonIgnore]
    public User User { get; set; } = null!;

    public string Name
    {
        get => name;
        init => name = value;
    }

    public int Health
    {
        get => health;
        private set => health = Math.Clamp(value, 0, 100);
    }
    public int Mana
    {
        get => mana;
        private set => mana = Math.Clamp(value, 0, 100);
    }
    public int Cheerful
    {
        get => cheerful;
        private set => cheerful = Math.Clamp(value, -10, 10);
    }
    public int Tire
    {
        get => tire;
        private set => tire = Math.Clamp(value, 0, 100);
    }
    public int Money 
    { 
        get => money;
        private set => money = value;
    }

    public void Work()
    {
        Cheerful -= 5;
        Mana -= 30;
        Money += 100;
        Tire += 70;
    }
    public void Meditate()
    {
        Cheerful += 1;
        Mana -= 10;
        Tire += 10;
    }

    public void DrinkAndWatchSerial()
    {
        Cheerful -= 1;
        Mana += 30;
        Tire += 10;
        Health -= 5;
        Money -= 20;
    }

    public void GoBar()
    {
        Cheerful += 1;
        Mana += 60;
        Tire += 40;
        Health -= 10;
        Money -= 100;
    }

    public void DrinkWithMarginals()
    {
        Cheerful += 5;
        Health -= 80;
        Mana += 90;
        Tire += 80;
        Money -= 150;
    }

    public void SingInMetro()
    {
        Cheerful += 1;
        Money += Mana > 40 && Mana < 70 ? 60 : 10;
        Mana += 10;
        Tire += 20;
    }

    public void Sleep()
    {
        if (Mana < 30) Health += 90;
        if (Mana > 70) Cheerful -= 3;
        Mana -= 50;
        Tire -= 70;
    }
}
