# C# 14 geeft extensions een nieuw jasje — en laat het oude gewoon hangen

**Ken je de extension method al? Dan weet je hoe je een bestaand type een extra methode kunt geven zonder de oorspronkelijke type-declaratie aan te passen. Met C# 14 kun je dat ook in een extension block doen — en daar passen bovendien properties in. Geen grote verbouwing van je code, wel een extra manier om extensions op te schrijven.**

De klassieke vorm is voor veel C#-developers vertrouwd: een static method waarvan de eerste parameter met `this` is gemarkeerd. Die parameter geeft aan op welk type de extension wordt aangeboden. Zo kan een methode bijvoorbeeld op een `string` worden aangeroepen alsof die bij `string` hoort:

```csharp
public static class StringExtensions
{
    public static bool IsBlank(this string text) =>
        string.IsNullOrWhiteSpace(text);
}
```

Met C# 14 kun je extensions ook declareren in een extension block. Daarin kun je methoden en properties voor een bestaand type bij elkaar zetten, zonder de oorspronkelijke declaratie van dat type te veranderen. Een illustratief voorbeeld voor `string`:

```csharp
public static class StringExtensions
{
    extension (string text)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(text);
        public string Trimmed() => text.Trim();
    }
}
```

In gebruik ziet dat er zo uit:

```csharp
if (input.IsBlank)
{
    // ...
}

var cleaned = input.Trimmed();
```

De property `IsBlank` en de methode `Trimmed()` staan in hetzelfde block, met `string` als type waarop ze worden aangeboden. Let op het verschil in aanroep: de property gebruik je zonder haakjes; de methode met. Het voorbeeld laat de syntaxis zien, niet een complete oplossing voor alle stringgevallen. [S2, S3]

Dat maakt extension blocks interessant voor wie bestaande types wil uitbreiden met een combinatie van methoden en properties. De declaratie ziet er anders uit dan de bekende `this`-parameter, maar het uitgangspunt blijft herkenbaar: je voegt extension members toe zonder het oorspronkelijke type aan te passen. [S1, S2]

En de klassieke vorm? Die blijft gewoon beschikbaar. C# 14 vervangt dus niet de vertrouwde extension method; het voegt een tweede manier toe om extensions uit te drukken. Welke vorm je gebruikt, hangt af van wat je wilt declareren en hoe je de code wilt organiseren — er is hier geen reden om van een syntaxiswijziging meteen een migratieproject te maken. [S1, S2]

Voor .NET- en C#-teams is dat een bescheiden maar nuttige uitbreiding van de taal: extension blocks maken properties mogelijk naast methoden, terwijl de bekende methodevorm blijft bestaan. Bekijk de syntaxis eens in je eigen codebase; misschien past een block bij een uitbreiding die je toch al wilde groeperen.