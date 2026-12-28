# Een AI-vraag met vaste antwoordopties: maak kennis met `IDecisionClient`

**Niet elke AI-vraag hoeft om een alinea tekst te vragen. Soms wil je gewoon weten: in welke categorie valt dit ticket, hoe urgent is het en hoe waarschijnlijk is een refund? `IDecisionClient` is een experimentele .NET-interface voor precies dat soort afgebakende vragen.**

Het helpt om de naam niet te groot te maken: `IDecisionClient` is geen model en ook geen autonome beslisser. Het is een interface waarmee je een model van een provider vragen en invoer kunt geven, en antwoorden terugkrijgt. De interessante keuze zit in de vorm van die vragen: vooraf gedefinieerde antwoorden, geen leeg tekstvak waarin het model zelf maar moet bedenken wat voor antwoord past.

## Van vrije tekst naar een begrensde keuze

De API gebruikt onder meer `DecisionDefinition<T>` en `DecisionResponse<T>` om vragen en resultaten getypeerd te beschrijven. Een vraag kan bijvoorbeeld worden gedefinieerd op basis van een C#-record. Vervolgens accepteert `GetDecisionAsync` de vragen en de invoer, en levert het antwoorden terug.

Dat past bij verschillende soorten keuzes: een ja/nee-beslissing, een selectie uit meerdere opties of een score op een geordende schaal. Bij mogelijke antwoorden kunnen ook waarschijnlijkheden worden teruggegeven. Dat geeft je applicatie meer informatie dan alleen één gekozen optie, maar het is geen garantie dat een uitkomst klopt op de data of in de context van jouw organisatie. Behandel zo’n kans dus niet als een stempel van zekerheid.

Een concreet voorbeeld staat in [`01-decide.cs`](https://github.com/luisquintanilla/dotnet-decision-samples): één request vraagt om een categorie voor een supportticket, een refund-waarschijnlijkheid en een urgentiescore. Dat is herkenbaar werk voor een ticketing- of supportapplicatie. Je kunt de uitkomsten bijvoorbeeld gebruiken als invoer voor een vervolgstap in je eigen workflow; de beslissing over wat er daarna gebeurt blijft bij je applicatie.

## Niet voor elk soort AI-werk

Hier ligt ook de grens. Wil je een ticket laten samenvatten, een uitleg laten schrijven of een open vraag laten beantwoorden, dan gaat het niet om een keuze uit vooraf bepaalde antwoorden. Microsoft positioneert dat soort open-ended generatietaken bij chatmodellen. Een applicatie kan beide benaderingen combineren: een chatmodel voor een samenvatting, en een decision model voor een begrensde classificatie of score. Welke combinatie past, hangt af van de taak.

Voor .NET- en Azure-teams is vooral dat onderscheid nuttig. Het maakt een AI-integratie makkelijker te bespreken in termen die we al kennen: welke input gaat erin, welk type antwoord verwachten we, en wat doet onze code ermee? De typed definities maken die structuur expliciet, zonder te suggereren dat het model daarmee automatisch de juiste bedrijfsbeslissing neemt.

`IDecisionClient` is experimenteel; de API-vorm kan dus veranderen. Wie wil zien hoe de interface en voorbeelden er nu uitzien, kan beginnen bij [Microsofts introductie](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/), de [release-informatie](https://github.com/dotnet/extensions/releases/tag/v11.1.0) en de [decision-samples](https://github.com/luisquintanilla/dotnet-decision-samples). Een interessante verkenning als je AI niet alleen tekst wilt laten schrijven, maar ook gestructureerde keuzes wilt laten aanleveren.