# Geen chatbot voor alles: `IDecisionClient` in .NET

**Niet elke modelvraag vraagt om een mooi geschreven alinea. Soms wil je gewoon een antwoord uit een lijstje: welk type supportticket is dit, hoe urgent is het, of vraagt de klant waarschijnlijk om een refund? Voor dat soort afgebakende vragen introduceert Microsoft in .NET `IDecisionClient`.**

Dat onderscheid klinkt klein, maar is handig zodra je modelwerk in een applicatie wilt inpassen. Bij een open vraag kan een model allerlei tekst genereren. Bij een beslisvraag liggen de mogelijke antwoorden vooraf vast: ja of nee, een keuze uit categorieën, of een score op een geordende schaal. Het model geeft vervolgens antwoorden en bijbehorende waarschijnlijkheden terug.

## Een getypeerd antwoord in plaats van vrije tekst

`IDecisionClient` zit in `Microsoft.Extensions.AI.Abstractions` en biedt onder meer `GetDecisionAsync`. Je geeft de vraag en de input mee; de client levert antwoorden terug. De interface is een gedeelde .NET-afspraak waar een implementatie een provider aan koppelt. Het is dus niet zelf een model, en ook geen algemene chatbot-API.

De typed API maakt het idee herkenbaar voor C#-ontwikkelaars. Met `DecisionDefinition<T>` kun je vragen beschrijven aan de hand van een C#-record; `DecisionResponse<T>` staat voor het ingevulde resultaat. In plaats van een lap tekst te ontleden, werk je zo met velden die passen bij je domein.

Neem een supportticket. Een voorbeeld in de [decision-samples-repository](https://github.com/luisquintanilla/dotnet-decision-samples) vraagt naar de categorie, de kans dat de klant een refund vraagt en een urgentiescore. Dat zijn verschillende soorten vragen, maar ze hebben één nuttige eigenschap gemeen: de applicatie weet vooraf wat voor antwoord ze verwacht. Bij een ordinale schaal kun je bovendien een verwachte score berekenen op basis van de waarschijnlijkheden van de mogelijke scores.

Dat maakt de uitkomst niet automatisch juist, en waarschijnlijkheden zijn geen bewijs van nauwkeurigheid of gekalibreerd vertrouwen. Zie ze als modeluitvoer die je applicatie kan gebruiken en beoordelen, niet als een besluit dat zichzelf neemt.

## Beslisvraag of chatvraag?

Microsoft maakt de grens praktisch: gebruik decision models voor vragen met vooraf bepaalde antwoorden; voor open schrijven, documenten samenvatten en uitleg genereren verwijst Microsoft naar chatmodellen. Een applicatie kan beide inzetten. Denk bijvoorbeeld aan een vaste ticketcategorie voor je workflow, naast een chatmodel dat een toelichting formuleert. De ene taak vraagt om een begrensd antwoord, de andere om vrije tekst.

Dat is vooral prettig als je nu vooral “AI” als één grote categorie ziet. De vraag is niet alleen welk model je kiest, maar ook welk soort resultaat je nodig hebt. `IDecisionClient` geeft .NET-code een getypeerde ingang voor die eerste, afgebakende categorie.

Let wel: de API is experimenteel en kan nog van vorm veranderen. Lees de [introductie van Microsoft](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) en bekijk de [samples](https://github.com/luisquintanilla/dotnet-decision-samples) als je wilt zien hoe zo’n beslisvraag eruitziet. Een goede kleine verkenning voor je volgende ticketflow: bepaal eerst welke antwoorden vaststaan — en welke vragen nog écht een gesprek nodig hebben.
