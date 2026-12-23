# C# zonder eerst een `.csproj` te maken? Dat kan

**Wil je een klein idee in C# uitproberen, maar heb je geen zin om eerst een traditioneel project op te zetten? Met file-based apps kun je een C#-sourcefile draaien zonder zelf vooraf een `.csproj` aan te maken. De belangrijke nuance: C# wordt daarmee geen nieuwe soort script. De .NET SDK regelt de projectconfiguratie en compileert je code nog steeds tot een gewone C#-applicatie.**

Dat maakt file-based apps vooral een andere, lichtere manier om met C# te beginnen. Je start bij het bestand met de code, in plaats van eerst zelf de bekende projectstructuur te organiseren. Handig als je bijvoorbeeld een kleine programmeeridee wilt verkennen of een eenvoudige C#-taak wilt uitwerken zonder meteen een volledig project op te zetten.

Ook voor DevOps-werk is dat een herkenbaar moment: je wilt misschien even onderzoeken hoe je een klein stukje logica in C# vormgeeft, zonder dat die verkenning direct een nieuw project met zich meebrengt. Dat is een mogelijke toepassing, geen belofte dat elk scriptje meteen geschikt is voor een productieproces. Het voordeel zit hier in de instap: minder projectconfiguratie die je zelf hoeft te maken voordat je met de code aan de slag kunt.

## Minder projectceremonie, geen nieuwe runtime

Wat gebeurt er achter de schermen? De .NET SDK genereert de benodigde projectconfiguratie en compileert de sourcefile. Het resultaat is dus een reguliere C#-applicatie. “C# als script” beschrijft in deze context de eenvoudigere manier waarop je de code kunt gebruiken, niet een C#-interpreter die de code op een heel andere manier uitvoert.

Dat onderscheid is nuttig om je verwachtingen goed te zetten. Je slaat het zelf aanmaken van een traditionele `.csproj` over; je slaat het compileren niet over. De SDK neemt een deel van de projectopzet uit handen, maar C# blijft C#.

Voor een groter stuk werk kan een traditioneel project nog steeds de passende vorm zijn. Maar wil je eerst een klein idee proberen of een beperkte taak uitwerken, dan is file-based C# een aantrekkelijke route om te ontdekken. De moeite waard om te bekijken als je graag met C# werkt, maar niet elke verkenning wilt laten beginnen met projectbestanden.