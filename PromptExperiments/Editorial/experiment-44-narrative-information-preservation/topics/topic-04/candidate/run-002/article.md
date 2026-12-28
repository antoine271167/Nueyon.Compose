# C# 14 geeft extension members een nieuw jasje

**Je kent extension methods waarschijnlijk als die handige static methods waarmee je iets aan een bestaand type toevoegt zonder de oorspronkelijke type-definitie aan te passen. In C# 14 komt daar een tweede manier bij: extension blocks. Geen vervanging van de vertrouwde vorm, maar een andere manier om extension members bij elkaar te zetten.**

De klassieke extension method ziet er ongeveer zo uit:

```csharp
public static bool IsBlank(this string value)
{
    // implementatie
}
```

De `this` op de eerste parameter maakt duidelijk dat je de method kunt aanroepen alsof die bij `string` hoort. De definitie staat nog steeds ergens anders, bijvoorbeeld in een static class. Die vorm blijft gewoon beschikbaar.

Met een extension block kun je in plaats daarvan een groep members voor een bestaand type declareren. Denk aan een property én een method voor `string`:

```csharp
public static class StringExtensions
{
    extension(string value)
    {
        public bool IsBlank => /* implementatie */;
        public string Trimmed() => /* implementatie */;
    }
}
```

Dit is een schets van de declaratie; de implementaties zijn weggelaten. Het relevante verschil zit in de vorm: de receiver, hier `string value`, staat bij het block. De members daarbinnen kunnen vervolgens als members van een string worden gebruikt: `text.IsBlank` en `text.Trimmed()`.

Dat maakt ook het verschil tussen de twee voorbeelden zichtbaar. `IsBlank` is een property en wordt dus zonder haakjes aangesproken; `Trimmed()` is een method en krijgt wel haakjes. Een extension block kan zulke members voor een bestaand type aanbieden zonder de oorspronkelijke declaratie van dat type te veranderen.

Voor .NET- en Azure-code is dit vooral een nieuwe optie om over je API-vorm na te denken. Stel dat je een aantal aanvullende members voor één type hebt: een block kan die in één declaratie groeperen. Heb je een losse extension method, dan blijft de klassieke `this`-parameter net zo goed een geldige vorm. Er is geen reden om één stijl automatisch als beter te bestempelen; het gaat om een extra manier om de code uit te drukken.

Dus kom je C# 14 tegen in een project of voorbeeld, kijk dan eens naar de extension blocks. Je herkent het doel meteen, en kunt zelf beoordelen of die groepering past bij de extensions die je schrijft. De vertrouwde extension method loopt ondertussen nergens heen.