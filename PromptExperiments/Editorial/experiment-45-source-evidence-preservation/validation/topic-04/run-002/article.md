# C# 14 geeft extensions een nieuw jasje — mét properties

**Een extension ken je waarschijnlijk als die handige static method waarmee je een bestaande .NET-type nét wat prettiger kunt gebruiken. In C# 14 kun je extensions ook groeperen in een `extension`-block, en daar properties naast methods zetten. Geen vervanging van de vertrouwde syntax, wel een extra manier om je API vorm te geven.**

De klassieke extension method ziet er ongeveer zo uit: een static method in een static class, met `this` voor het eerste parameter. Dat parameter is het object waarop je de method aanroept. Zo kun je bijvoorbeeld een helper op `string` aanbieden zonder de oorspronkelijke `string`-declaratie te wijzigen. Die bekende vorm blijft gewoon beschikbaar in C# 14.

De nieuwe syntax maakt de receiver expliciet bovenaan een block. Binnen dat block kun je meerdere extension members bij elkaar zetten. Bijvoorbeeld een property die controleert of tekst leeg of alleen whitespace is, en een method die tekst trimt:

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

Met de namespace van `TextExtensions` in scope kun je de members zo gebruiken:

```csharp
bool blank = "  ".IsBlank;
string text = " hello ".Trimmed();
```

Binnen het block is `value` de receiver: de string waarop de extension wordt gebruikt. De property en method staan zo bij elkaar als members die je op een `string` kunt aanroepen. Dat kan van pas komen als je een kleine, herkenbare API rond een bestaand type wilt aanbieden: een eigenschap voor een waarde die je opvraagt, een method voor een bewerking.

Dat is vooral een andere manier om je intentie in code te organiseren; de syntax op zichzelf zegt niets over snelheid of onderhoudbaarheid. En er zijn nog steeds regels voor waar je zo’n block declareert: het moet in een niet-geneste, niet-generieke static class staan. De oorspronkelijke type-declaratie hoeft er niet voor te veranderen.

Kortom: C# 14 breidt het repertoire voor extensions uit. De `this`-parameter blijft vertrouwd terrein; het extension-block geeft je daarnaast een plek om methodes en properties rond dezelfde receiver te groeperen. Welke vorm bij jouw code past, kun je zelf bepalen — en je hoeft je bestaande extension methods er niet voor om te bouwen.

Meer voorbeelden en details vind je in de [C# 14-overzichtspagina](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14), de [programmeerhandleiding voor extension methods](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/extension-methods) en de referentie voor het [`extension`-keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/extension).
