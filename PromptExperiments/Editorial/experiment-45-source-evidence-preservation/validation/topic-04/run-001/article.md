# C# 14 geeft extension methods een nieuwe vorm

**Een `string` uitbreiden met een property zonder de `string` zelf aan te passen? Dat kon al met extension methods voor methods; C# 14 voegt daar extension blocks aan toe. Die laten je methods én properties voor een bestaand type bij elkaar declareren — terwijl de vertrouwde syntax gewoon blijft bestaan.**

Als .NET-developer ken je de klassieke extension method waarschijnlijk al. Je schrijft een static method waarvan de eerste parameter `this` heeft, en kunt die vervolgens aanroepen alsof hij bij het ontvangertype hoort. Handig als je een type wilt aanvullen waarvan je de oorspronkelijke declaratie niet beheert.

C# 14 biedt daarvoor een extra declaratievorm: het extension block. Daarin staat het ontvangertype één keer, waarna je de extension members voor dat type groepeert. Zo kan dat er voor `string` uitzien:

```csharp
public static class TextExtensions
{
    extension(string value)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(value);
        public string Trimmed() => value.Trim();
    }
}
```

Met de namespace waarin `TextExtensions` staat in scope, kun je de members gebruiken als volgt:

```csharp
bool blank = "  ".IsBlank;
string text = " hello ".Trimmed();
```

`IsBlank` is hier een property; `Trimmed()` is een method. De extension block groepeert ze voor dezelfde receiver, in dit geval `string`. De oorspronkelijke declaratie van `string` hoeft daarvoor niet te veranderen. Het block staat in een static class die niet genest en niet generiek is.

Dat verschil in vorm is de kern van deze toevoeging. Met de bestaande syntax kun je extension methods blijven schrijven, bijvoorbeeld met een `this string value`-parameter. Extension blocks voegen een andere manier toe om members te declareren, waaronder properties. Ze vervangen de bekende methodevorm dus niet.

Voor alledaags werk is het idee makkelijk voor te stellen: je hebt een bestaand type uit .NET of een library en wilt er een paar samenhangende members naast aanbieden. Het type zelf blijft ongemoeid, terwijl je gebruikscode een member-achtige API kan krijgen. Of je die members met de klassieke syntax of in een extension block declareert, hangt af van wat je wilt uitdrukken; hier is geen vorm als algemene winnaar aan te wijzen.

Wie al met extension methods werkt, hoeft dus geen compleet nieuw concept te leren. Wel is het de moeite waard om de nieuwe syntax te bekijken: vooral het groeperen van methods en properties maakt duidelijk wat C# 14 aan het bestaande gereedschap toevoegt.

Meer lezen: [C# 14: extension members](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14) · [Extension methods](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/extension-methods) · [Het `extension`-keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/extension)
