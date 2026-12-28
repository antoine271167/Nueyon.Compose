# C# 14 geeft extensions een nieuwe vorm

**Een extension method is voor veel C#-developers bekend terrein: je voegt gedrag toe aan een type zonder de oorspronkelijke declaratie aan te passen. Met C# 14 kun je zulke uitbreidingen ook in een extension block zetten — en daar properties naast methods groeperen. De vertrouwde syntax blijft gewoon bestaan.**

De klassieke vorm herken je aan een statische method met `this` voor de eerste parameter. Dat `this` maakt duidelijk op welk type je de extension wilt kunnen aanroepen:

```csharp
public static class StringExtensions
{
    public static string Trimmed(this string value)
    {
        // implementatie
    }
}
```

C# 14 voegt een andere manier toe om extensions te declareren: een extension block. Daarin staat het type waarop de uitbreiding van toepassing is, gevolgd door de members die je eraan toevoegt. Zo kun je bijvoorbeeld een `IsBlank`-property en een `Trimmed()`-method bij elkaar zetten:

```csharp
public static class StringExtensions
{
    extension(string value)
    {
        public bool IsBlank { /* implementatie */ }
        public string Trimmed() { /* implementatie */ }
    }
}
```

Dit is een syntaxschets; de implementaties zijn bewust weggelaten. Het interessante zit hier in de vorm: de extension wordt als blok voor `string` geschreven, met daarin zowel een property als een method. De oorspronkelijke declaratie van `string` hoef je daarvoor niet te veranderen.

Dat is een handige ontwikkeling om te kennen als je in .NET-code uitbreidingen rond bestaande types tegenkomt of zelf wilt organiseren. Denk aan helpers rond tekst die je in verschillende delen van een applicatie gebruikt. In een extension block kun je verwante members bij elkaar laten staan, en een uitbreiding hoeft niet uitsluitend een method te zijn: properties kunnen er ook in.

Belangrijk is dat dit geen vervanging van de bekende aanpak is. De statische extension method met een `this`-parameter blijft beschikbaar; C# 14 breidt alleen de manieren uit waarop je extensions kunt uitdrukken. Welke vorm het best past, hangt af van hoe je de members wilt lezen en groeperen — reden genoeg om de nieuwe syntax eens naast de vertrouwde vorm te bekijken in je C#-code.