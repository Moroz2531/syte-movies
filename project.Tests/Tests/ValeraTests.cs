using System;
using Xunit;

public class ValeraTests
{
    [Fact]
    public void Constructor_SetsHealth100_EverythingElseZero()
    {
        var v = new Valera();

        Assert.Equal(100, v.Health);
        Assert.Equal(0, v.Mana);
        Assert.Equal(0, v.Tire);
        Assert.Equal(0, v.Cheerful);
        Assert.Equal(0, v.Money);
    }

    [Fact]
    public void Work_DoesNothing_WhenManaTooHigh()
    {
        var v = new Valera();
        v.GoBar();
        var (m, t, c) = (v.Money, v.Tire, v.Cheerful);

        v.Work();

        Assert.Equal(m, v.Money);
        Assert.Equal(t, v.Tire);
        Assert.Equal(c, v.Cheerful);
    }

    [Fact]
    public void Work_DoesNothing_WhenTireTooHigh()
    {
        var v = new Valera();
        v.SingInMetro();
        var (m, c) = (v.Money, v.Cheerful);

        v.Work();

        Assert.Equal(m, v.Money);
        Assert.Equal(c, v.Cheerful);
    }

    [Fact]
    public void Work_Executes_WhenManaLowAndTireLow()
    {
        var v = new Valera();

        v.Work();

        Assert.Equal(100, v.Money);
        Assert.Equal(70, v.Tire);
        Assert.Equal(0, v.Mana);
        Assert.Equal(-5, v.Cheerful);
    }

    [Fact]
    public void Work_ManaStaysAtZero_WhenAlreadyZero()
    {
        var v = new Valera();

        v.Work();

        Assert.Equal(0, v.Mana);
    }

    [Fact]
    public void Meditate_IncreasesCheerfulAndTire_DecreasesMana()
    {
        var v = new Valera();
        v.SingInMetro();

        v.Meditate();

        Assert.Equal(2, v.Cheerful);
        Assert.Equal(0, v.Mana);
        Assert.Equal(30, v.Tire);
    }

    [Fact]
    public void Meditate_ClampsManaAtZero_WhenInsufficientMana()
    {
        var v = new Valera();

        v.Meditate();

        Assert.Equal(0, v.Mana);
        Assert.Equal(1, v.Cheerful);
        Assert.Equal(10, v.Tire);
    }

    [Fact]
    public void Meditate_ClampsCheerfulAtMax10()
    {
        var v = new Valera();
        v.DrinkWithMarginals();
        v.DrinkWithMarginals();

        v.Meditate();

        Assert.Equal(10, v.Cheerful);
    }

    [Fact]
    public void DrinkAndWatchSerial_AppliesAllEffects()
    {
        var v = new Valera();

        v.DrinkAndWatchSerial();

        Assert.Equal(-1, v.Cheerful);
        Assert.Equal(30, v.Mana);
        Assert.Equal(10, v.Tire);
        Assert.Equal(95, v.Health);
        Assert.Equal(-20, v.Money);
    }

    [Fact]
    public void DrinkAndWatchSerial_ClampsHealthAtZero()
    {
        var v = new Valera();
        for (int i = 0; i < 19; i++) v.DrinkAndWatchSerial();
        Assert.Equal(5, v.Health);

        v.DrinkAndWatchSerial();

        Assert.Equal(0, v.Health);
    }

    [Fact]
    public void GoBar_AppliesAllEffects()
    {
        var v = new Valera();

        v.GoBar();

        Assert.Equal(1, v.Cheerful);
        Assert.Equal(60, v.Mana);
        Assert.Equal(40, v.Tire);
        Assert.Equal(90, v.Health);
        Assert.Equal(-100, v.Money);
    }

    [Fact]
    public void GoBar_ClampsManaAt100()
    {
        var v = new Valera();
        v.GoBar();
        v.GoBar();

        Assert.Equal(100, v.Mana);
    }

    [Fact]
    public void GoBar_ClampsHealthAtZero()
    {
        var v = new Valera();
        for (int i = 0; i < 10; i++) v.GoBar();

        Assert.Equal(0, v.Health);
    }

    [Fact]
    public void DrinkWithMarginals_AppliesAllEffects()
    {
        var v = new Valera();

        v.DrinkWithMarginals();

        Assert.Equal(5, v.Cheerful);
        Assert.Equal(20, v.Health);
        Assert.Equal(90, v.Mana);
        Assert.Equal(80, v.Tire);
        Assert.Equal(-150, v.Money);
    }

    [Fact]
    public void DrinkWithMarginals_ClampsHealthAtZero_OnSecondDrink()
    {
        var v = new Valera();
        v.DrinkWithMarginals();

        v.DrinkWithMarginals();

        Assert.Equal(0, v.Health);
    }

    [Fact]
    public void SingInMetro_Gives10_WhenManaBelow40()
    {
        var v = new Valera();

        v.SingInMetro();

        Assert.Equal(10, v.Money);
        Assert.Equal(10, v.Mana);
        Assert.Equal(20, v.Tire);
        Assert.Equal(1, v.Cheerful);
    }

    [Fact]
    public void SingInMetro_Gives60_WhenManaBetween41And69()
    {
        var v = new Valera();
        v.GoBar();
        var moneyBefore = v.Money;

        v.SingInMetro();

        Assert.Equal(moneyBefore + 60, v.Money);
    }

    [Fact]
    public void SingInMetro_Gives10_WhenManaEquals40_Boundary()
    {
        var v = new Valera();
        v.SingInMetro();
        v.SingInMetro();
        v.SingInMetro();
        v.SingInMetro();
        var moneyBefore = v.Money;

        v.SingInMetro();

        Assert.Equal(moneyBefore + 10, v.Money);
    }

    [Fact]
    public void SingInMetro_Gives60_WhenManaIs41()
    {
        var v = new Valera();
        v.SingInMetro();
        v.SingInMetro();
        v.SingInMetro();
        v.SingInMetro();
        v.SingInMetro();
        var moneyBefore = v.Money;

        v.SingInMetro();

        Assert.Equal(moneyBefore + 60, v.Money);
    }

    [Fact]
    public void SingInMetro_ClampsManaAt100()
    {
        var v = new Valera();
        v.GoBar();
        v.GoBar();

        v.SingInMetro();

        Assert.Equal(100, v.Mana);
    }

    [Fact]
    public void Sleep_Heals_WhenManaBelow30()
    {
        var v = new Valera();
        v.GoBar();
        v.GoBar();
        Assert.Equal(80, v.Health);

        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        Assert.Equal(60, v.Health);

        v = new Valera();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        v.DrinkAndWatchSerial();
        Assert.Equal(75, v.Health);

        var v2 = new Valera();
        v2.Sleep();

        Assert.Equal(100, v2.Health);
    }

    [Fact]
    public void Sleep_DoesNotHeal_WhenMana30OrMore()
    {
        var v = new Valera();
        v.GoBar();

        v.Sleep();

        Assert.Equal(90, v.Health);
        Assert.Equal(10, v.Mana);
        Assert.Equal(0, v.Tire);
    }

    [Fact]
    public void Sleep_ReducesCheerful_WhenManaAbove70()
    {
        var v = new Valera();
        v.GoBar();
        v.GoBar();

        v.Sleep();

        Assert.Equal(-1, v.Cheerful);
    }

    [Fact]
    public void Sleep_DoesNotReduceCheerful_WhenManaExactly70()
    {
        var v = new Valera();
        v.SingInMetro();
        for (int i = 0; i < 6; i++) v.SingInMetro();
        Assert.Equal(70, v.Mana);
        var cheerBefore = v.Cheerful;

        v.Sleep();

        Assert.Equal(cheerBefore, v.Cheerful);
    }

    [Fact]
    public void Sleep_AdjustsManaAndTire()
    {
        var v = new Valera();
        v.GoBar();

        v.Sleep();

        Assert.Equal(10, v.Mana);
        Assert.Equal(0, v.Tire);
    }

    [Fact]
    public void Sleep_TireDoesNotGoNegative()
    {
        var v = new Valera();

        v.Sleep();

        Assert.Equal(0, v.Tire);
    }

    [Fact]
    public void Sleep_ManaDoesNotGoNegative()
    {
        var v = new Valera();

        v.Sleep();

        Assert.Equal(0, v.Mana);
        Assert.Equal(100, v.Health);
    }

    [Fact]
    public void Scenario_WorkThenSleep()
    {
        var v = new Valera();

        v.Work();

        Assert.Equal(0, v.Mana);
        Assert.Equal(70, v.Tire);
        Assert.Equal(-5, v.Cheerful);
        Assert.Equal(100, v.Money);

        v.Sleep();

        Assert.Equal(100, v.Health);
        Assert.Equal(-5, v.Cheerful);
        Assert.Equal(0, v.Mana);
        Assert.Equal(0, v.Tire);
    }

    [Fact]
    public void Scenario_BadDay_DrinkAndMarginalsThenSleep()
    {
        var v = new Valera();

        v.DrinkWithMarginals();

        v.Sleep();

        Assert.Equal(20, v.Health);
        Assert.Equal(2, v.Cheerful);
        Assert.Equal(40, v.Mana);
        Assert.Equal(10, v.Tire);
    }

    [Fact]
    public void Scenario_CheerfulNeverExceeds10()
    {
        var v = new Valera();
        for (int i = 0; i < 20; i++) v.DrinkWithMarginals();

        Assert.Equal(10, v.Cheerful);
        Assert.Equal(0, v.Health);
    }

    [Fact]
    public void Scenario_CheerfulNeverBelowMinus10()
    {
        var v = new Valera();
        for (int i = 0; i < 30; i++) v.Work();

        Assert.Equal(-5, v.Cheerful);
    }

    [Fact]
    public void Money_CanGoNegative()
    {
        var v = new Valera();

        v.DrinkWithMarginals();

        Assert.Equal(-150, v.Money);
    }

    [Fact]
    public void Money_HasNoUpperBound()
    {
        var v = new Valera();
        for (int i = 0; i < 20; i++) v.SingInMetro();

        Assert.True(v.Money > 100);
    }
}
