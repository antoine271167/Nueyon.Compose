# Niet elke AI-vraag is een chat: maak kennis met `IDecisionClient`

**Wil je een model laten kiezen uit vaste opties, inschatten hoe waarschijnlijk iets is of een score op een schaal bepalen? `IDecisionClient` biedt .NET-applicaties een gedeelde interface voor dat soort afgebakende beslissingen. Het is geen model en ook geen algemene chatbot, maar een manier om een providermodel gerichte vragen te stellen en gestructureerde antwoorden terug te krijgen.**

Dat onderscheid is handig als je AI toevoegt aan een bestaande workflow. Een supportticket verwerken kan bijvoorbeeld meer vragen oproepen dan alleen “wat staat hier?”. In het gepubliceerde [C#-voorbeeld `01-decide.cs`](https://github.com/luisquintanilla/dotnet-decision-samples) vraagt één request om de categorie van een ticket, de kans dat de klant om terugbetaling vraagt en een urgentiescore. Dat zijn beslissingen met vooraf bepaalde mogelijke antwoorden, geen verzoeken om een vrij geschreven analyse.

## Van C#-definitie naar getypeerd antwoord

De API ondersteunt onder meer ja/nee-vragen, meerkeuzevragen en geordende schalen. Met `DecisionDefinition<T>` kun je vragen definiëren aan de hand van een C#-record. `GetDecisionAsync` accepteert de vragen en invoer en levert antwoorden terug; `DecisionResponse<T>` geeft de uitkomst een bijbehorend type. Zo beschrijf je de gewenste structuur in je .NET-code, in plaats van achteraf zelf een vrij tekstantwoord te ontleden. De [beschrijving van typed decisions](https://github.com/dotnet/extensions/releases/tag/v11.1.0) en de [decision samples](https://github.com/luisquintanilla/dotnet-decision-samples) laten dat patroon zien.

Bij mogelijke antwoorden kan het model ook waarschijnlijkheden teruggeven. Voor een geordende schaal kun je die gebruiken om een verwachte score te berekenen, zoals beschreven in de [introductie van Microsoft](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/). Zulke waarschijnlijkheden zijn modeluitvoer; op zichzelf tonen ze niet aan dat de uitkomst voor jouw toepassing gekalibreerd of nauwkeurig is. Het gepubliceerde supportticketvoorbeeld laat zien hoe je de API gebruikt, maar is geen validatie van de resultaten.

## Voor open vragen: chat

Microsoft noemt schrijven, documenten samenvatten en uitleg genereren als taken voor een chatmodel, niet voor een decision model. Een applicatie kan beide combineren: laat een model een ticket classificeren of scoren, en gebruik een chatmodel als er daarna een toelichting nodig is. De [uitleg over wanneer je een decision model gebruikt](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) beschrijft die rolverdeling.

`IDecisionClient` is de gedeelde .NET-abstractie waarmee je een model van een provider aanroept. De interface is dus geen zelfstandig beslissysteem. De API is experimenteel onder `MEAI001` en kan nog veranderen, zoals vermeld in de [release notes](https://github.com/dotnet/extensions/releases/tag/v11.1.0). Het supportticketvoorbeeld is een concrete manier om te zien hoe je meerdere vaste vragen in één request combineert.