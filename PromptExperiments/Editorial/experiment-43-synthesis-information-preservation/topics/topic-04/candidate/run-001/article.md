# C# 14 geeft extensions een nieuwe vorm

**Een handige uitbreiding hoeft niet in het type zelf te staan. C#-ontwikkelaars kennen daarvoor al extension methods; met C# 14 komt daar een manier bij om meerdere extensions, waaronder properties, bij elkaar te zetten. Geen vervanging van de vertrouwde syntax, wel een extra manier om hetzelfde soort uitbreidingen uit te drukken.**

Je kent waarschijnlijk de klassieke vorm: een statische methode waarvan de eerste parameter met `this` is gemarkeerd. Daardoor kun je de methode aanroepen alsof die bij het type van die parameter hoort. De oorspronkelijke type-declaratie blijft ongemoeid.

C# 14 voegt *extension blocks* toe. Daarin kun je methods en properties voor een bestaand type groeperen. Stel dat je aan `string` een `IsBlank`-property en een `Trimmed()`-method wilt toevoegen. Dat kan er schematisch zo uitzien:

```csharp
public static class StringExtensions
{
    extension(string value)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(value);
        public string Trimmed() => value.Trim();
    }
}
```

De method en property staan nu bij elkaar in het extension block. De ontvanger — hier `string value` — staat één keer bij het block, in plaats van als `this`-parameter bij iedere extension method. De implementaties hierboven zijn een eenvoudig voorbeeld van wat je met die members zou kunnen doen.

In gebruik leest het dan bijvoorbeeld zo:

```csharp
if (name.IsBlank)
{
    name = name.Trimmed();
}
```

Dat is het herkenbare idee achter extensions: je kunt extra members gebruiken zonder de oorspronkelijke declaratie van `string` te veranderen. Het nieuwe zit in hoe je die uitbreidingen declareert en groepeert. En het gaat niet alleen om methods: een property als `IsBlank` past ook in zo’n block.

Heb je al bestaande extension methods met een `this`-parameter? Die vorm blijft beschikbaar. Extension blocks komen erbij; C# 14 maakt er dus geen verplichte migratie van en schrijft ook niet voor welke vorm je moet kiezen. Je kunt ze zien als een extra stukje gereedschap wanneer je extensions voor een type bij elkaar wilt presenteren.

De volgende keer dat je extension methods toevoegt, is het de moeite waard om ook naar extension blocks te kijken. Niet omdat er één universeel juiste schrijfwijze is, maar omdat het verschil tussen losse methodes en een gegroepeerde set extensions nu explicieter in je code kan staan.