# C# 14 geeft extensions een nieuwe vorm

**Soms wil je een type net wat handiger maken, zonder de oorspronkelijke declaratie aan te passen. C# heeft daar al extension methods voor; met C# 14 komt er een extra manier bij om extensions te beschrijven én bij elkaar te zetten.**

De vertrouwde vorm ken je waarschijnlijk: een static extension method waarvan de eerste parameter met `this` aangeeft op welk type de uitbreiding werkt. Zo kun je extra functionaliteit aanbieden voor een bestaand type, zonder dat je de declaratie van dat type zelf verandert.

C# 14 voegt daar *extension blocks* aan toe. In zo’n block kun je methods en properties voor een bestaand type groeperen. Denk aan een uitbreiding voor `string` met een property `IsBlank` en een method `Trimmed()`. Die namen laten meteen zien waarom een block handig kan zijn om te begrijpen: het kan verschillende soorten uitbreidingen voor hetzelfde type bij elkaar tonen.

Dat is relevant bij heel herkenbaar werk. Stel dat je in een .NET-project een paar aanvullende mogelijkheden voor een bestaand type wilt aanbieden. Met extension blocks kun je die uitbreidingen als groep declareren, zonder de oorspronkelijke type-declaratie te wijzigen. De bestaande vorm van extension methods blijft daarnaast gewoon beschikbaar.

De belangrijke nuance: dit is een uitbreiding van de syntax, geen vervanging van de bekende aanpak. Een bestaand project hoeft dus niet ineens van de ene vorm naar de andere. En er is hier geen reden om één vorm als de beste keuze voor ieder project neer te zetten. Het praktische verschil zit in hoe je de extensions declareert: de vertrouwde static method-vorm, of een block waarin methods en properties voor een type gegroepeerd kunnen staan.

Voor medior C#-ontwikkelaars is dit vooral een kleine taalverandering met een duidelijke toepassing: je krijgt een nieuwe manier om te laten zien welke uitbreidingen bij welk type horen. Mijn advies: bekijk de extension-block-syntax zodra je C# 14 tegenkomt, en vergelijk die met de vorm die je al kent. Niet omdat je bestaande code moet ombouwen, maar omdat je straks een extra optie hebt wanneer je extensions toevoegt.