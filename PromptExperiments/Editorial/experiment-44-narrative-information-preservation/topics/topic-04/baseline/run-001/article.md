# C# 14 geeft extensions een nieuwe vorm

**Ken je extensions in C# vooral als static methods met `this` vooraan? In C# 14 kun je ze ook bij elkaar zetten in een extension block. Zo kun je voor een bestaand type niet alleen methods, maar ook properties als extension declareren — zonder de oorspronkelijke type-declaratie aan te passen.**

Een extension method is waarschijnlijk vertrouwd terrein: je declareert een static method en markeert de eerste parameter met `this`. Die parameter geeft aan voor welk type de extension bedoeld is. C# 14 voegt daar een andere schrijfwijze aan toe: het extension block.

Stel dat je extra leden voor `string` wilt aanbieden. In een extension block kun je bijvoorbeeld een property `IsBlank` en een method `Trimmed()` bij elkaar zetten:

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

Dit is een **vormschets**: de implementaties zijn bewust weggelaten. Het punt is de indeling. De extension wordt gekoppeld aan `string`, en de property en method staan samen in hetzelfde block. In gebruik kun je je voorstellen dat je `value.IsBlank` als property leest en `value.Trimmed()` als method aanroept.

Dat is een klein maar herkenbaar verschil in hoe je je code kunt organiseren: een property en een method voor hetzelfde bestaande type kunnen nu binnen één extension block staan. De oorspronkelijke declaratie van `string` hoeft daarvoor niet te veranderen.

Belangrijk: dit vervangt de bestaande vorm niet. De vertrouwde static extension method met een `this`-parameter blijft beschikbaar. C# 14 geeft je dus een extra manier om extension members te declareren, met blocks waarin je methods en properties kunt groeperen.

Werk je in C# en heb je extensions in je codebase, dan is dit een fijne nieuwe syntax om eens te bekijken. Niet omdat je bestaande aanpak ineens anders moet, maar omdat je nu nog een vorm hebt om je extensions uit te drukken.