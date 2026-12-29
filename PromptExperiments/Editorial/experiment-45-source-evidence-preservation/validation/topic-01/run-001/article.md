# Geen chatbot voor alles: maak kennis met `IDecisionClient`

**Een supportticket binnenkrijgen en daar een categorie, een inschatting van de refundvraag en een urgentiescore uit halen: dat zijn geen drie verzoeken om een mooi verhaal. Het zijn gestructureerde vragen met afgebakende antwoorden. Daarvoor is `IDecisionClient` bedoeld — een .NET-interface voor het aanroepen van een providermodel, niet zelf een model en al helemaal geen autonome beslisser.**

Voor .NET- en Azure-ontwikkelaars die AI vooral kennen als “stuur tekst naar een chatmodel en krijg tekst terug” is dit een nuttig onderscheid. Niet elke AI-taak vraagt om een gesprek. Soms wil je juist een antwoord dat in een vooraf bepaalde vorm past.

## Vragen met grenzen

Met `IDecisionClient` geef je vragen en input mee aan `GetDecisionAsync`; je krijgt antwoorden terug. De vragen kunnen bijvoorbeeld binair zijn, multiplechoice of op een geordende schaal staan. In plaats van een open tekstveld definieer je dus vooraf de antwoordruimte.

De .NET-abstractions bieden daarvoor onder meer `DecisionDefinition<T>` en `DecisionResponse<T>`. Je kunt een vraagdefinitie baseren op een C#-record en het antwoord als een getypeerd resultaat ontvangen. Dat maakt het idee herkenbaar: je beschrijft de structuur waar je applicatie mee verder kan, in plaats van achteraf te proberen een lap tekst in losse velden te ontleden. De interface is gedeeld; welke mogelijkheden en uitkomsten je krijgt, hangt niet automatisch op identieke wijze van elke provider af.

Een concreet voorbeeld staat in de [gepubliceerde samples](https://github.com/luisquintanilla/dotnet-decision-samples): één request over een supportticket vraagt om de categorie, de kans dat de klant een refund vraagt en een urgentiescore. Dat zijn verschillende soorten beslissingen, maar ze hebben één ding gemeen: de mogelijke antwoorden zijn te begrenzen. Bij een geordende schaal kunnen de kansen voor mogelijke antwoorden bovendien worden gebruikt om een verwachte score te berekenen.

Die kansen zijn geen keurmerk voor de nauwkeurigheid in jouw applicatie. De sample laat zien hoe je de API kunt gebruiken; het is geen validatie van resultaten op jouw tickets. Dat onderscheid is belangrijk zodra een score invloed krijgt op routering of prioriteit.

## Niet elk probleem is een beslissing

Wil je een klantvriendelijke uitleg schrijven, een document samenvatten of een antwoord in vrije tekst genereren? Dan past een chatmodel beter. Microsoft maakt die grens expliciet in de uitleg over [wanneer je een decision model gebruikt](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/). En je hoeft niet één van de twee voor altijd te kiezen: een applicatie kan gestructureerde beslissingen en chat combineren, elk voor het werk waar die vorm bij past.

Dat maakt `IDecisionClient` vooral interessant voor bestaande .NET-systemen waarin een volgende stap vaste velden nodig heeft: denk aan een categorie, keuze of schaalinschatting. De interface geeft je een manier om zulke vragen als getypeerde .NET-concepten te modelleren, zonder te doen alsof elk AI-probleem een chatbotprobleem is.

Wel met een duidelijke kanttekening voor wie dit wil uitproberen: de API is experimenteel (`MEAI001`) en de vorm kan veranderen. Zie het dus niet als een stabiel contract. Maar als je werk regelmatig neerkomt op “kies uit deze opties” in plaats van “schrijf hier een verhaal”, is de [introductie van `IDecisionClient`](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) een goede plek om verder te lezen.
