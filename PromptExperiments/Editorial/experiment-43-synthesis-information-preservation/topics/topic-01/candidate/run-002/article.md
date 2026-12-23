# Een modelvraag met duidelijke antwoordopties: maak kennis met `IDecisionClient`

**Niet elke AI-vraag is een uitnodiging om een heel gesprek te voeren. Soms wil je gewoon weten: ja of nee, welke optie past, of hoe iets scoort op een vaste schaal. Voor dat soort afgebakende vragen is `IDecisionClient` een interessante .NET-abstraction.**

Een belangrijke nuance meteen: `IDecisionClient` is niet zelf een model en ook geen autonome beslisser. Het is een interface waarmee een .NET-applicatie een vraag stelt aan het model van een provider. De rol van de abstraction zit in het soort vraag: geen open gesprek, maar een vraag waarvan de mogelijke antwoorden vooraf zijn gedefinieerd.

## Eerst de antwoordruimte, dan de vraag

Bij zo’n beslissing beschrijf je de vraag en de toegestane antwoorden met getypeerde definities. Dat kunnen bijvoorbeeld twee opties zijn, een keuze uit een lijst of waarden op een geordende schaal. De response is eveneens getypeerd en kan waarschijnlijkheden voor mogelijke antwoorden bevatten.

Denk als illustratie aan een applicatie die binnenkomende meldingen in vooraf bepaalde categorieën wil indelen. In plaats van te vragen “Wat vind je hiervan?” geef je een beperkte set categorieën mee en vraag je welke het best past. De app krijgt dan een antwoord in de vorm die bij die vooraf bepaalde opties hoort. Zo is duidelijker wat voor antwoord de applicatie verwacht — en waarop de rest van de code kan aansluiten.

Waarschijnlijkheden kunnen daarbij extra context geven over de mogelijke antwoorden. Maar ze zijn geen garantie dat een antwoord juist is, en ook geen meting van de nauwkeurigheid van het model. Zie ze als informatie over de antwoordopties, niet als een stempel “bewezen correct”.

## Niet elk AI-klusje is een beslissing

De grens van de use case is juist nuttig. Als je een alinea wilt laten schrijven of een tekst wilt laten samenvatten, is dat geen afgebakende vraag met een vooraf bepaalde antwoordruimte. Daarvoor zijn chatmodellen bedoeld. `IDecisionClient` is dus geen generieke chatinterface met een andere naam; het past bij vragen waarbij je vooraf weet welke soorten antwoorden acceptabel zijn.

Voor .NET- en Azure-teams maakt dat onderscheid het verkennen waard: kijk eerst naar het werk dat je applicatie wil laten doen. Is het een vaste keuze of schaal? Dan kan deze decision-model-aanpak passen. Is het schrijven, samenvatten of vrij heen-en-weer praten? Dan ligt een chatmodel meer voor de hand.

`IDecisionClient` is experimenteel, dus de API-vorm kan nog veranderen. Dat is reden om het als iets te verkennen te zien, niet om alvast op een onveranderlijke interface te rekenen. Maar als jouw vraag al duidelijke antwoordopties heeft, is dit een concrete manier om te onderzoeken hoe een model in een bestaande .NET-flow kan passen — zonder van elk probleem meteen een chatbot te maken.