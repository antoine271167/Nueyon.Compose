# Niet elk AI-vraagstuk vraagt om een chat

**Een model een alinea laten schrijven is iets anders dan het één keuze laten maken uit een vaste lijst. Voor dat tweede biedt `IDecisionClient` .NET-applicaties een getypeerde manier om een provider-model een afgebakende vraag te stellen. Handig om te kennen—zolang je het niet verwart met een chatbot of een autonome beslisser.**

Stel, een applicatie moet een supportticket indelen als *Facturatie*, *Toegang* of *Overig*. Je wilt geen creatief antwoord in vrije tekst; je wilt een keuze binnen die vooraf bepaalde opties. Dat is het soort vraag waarvoor een decision-model bedoeld is. Hetzelfde idee werkt voor een ja/nee-keuze of een geordende schaal.

Dat onderscheid is praktisch. Bij chat vraag je bijvoorbeeld om een samenvatting of uitleg in woorden. Bij een decision API leg je juist vast welke antwoorden mogelijk zijn. De ene aanpak is dus niet simpelweg een vervanger voor de andere: het hangt af van wat je van het model nodig hebt.

## Een getypeerde vraag en een getypeerd resultaat

`IDecisionClient` is de interface waarmee een .NET-applicatie een provider-model aanroept. Het is zelf geen model en neemt ook niet zelfstandig beslissingen namens je applicatie. Zie het als de verbinding tussen jouw code en een model dat een afgebakende vraag kan beantwoorden.

De vraag beschrijf je met `DecisionDefinition<T>`. Die structuur staat voor een decision-definitie met een typeparameter. Het resultaat komt terug als `DecisionResponse<T>`. Daarmee zijn vraag en antwoord verbonden aan een type, in plaats van dat je het idee van een keuze alleen als een losse tekstprompt behandelt.

In het ticketvoorbeeld bepaal je dus eerst de mogelijke categorieën en formuleer je de vraag binnen die grenzen. Vervolgens gebruik je `IDecisionClient` om die vraag aan het provider-model voor te leggen. De response is het getypeerde resultaat waarop je applicatie verder kan reageren. De precieze opties en vervolgstappen zijn natuurlijk keuzes die je zelf in je applicatie maakt.

Dat is voor .NET-ontwikkelaars een herkenbare scheiding: je beschrijft welke uitkomstvorm je verwacht, roept een externe capability aan en verwerkt het resultaat in je eigen code. Het model is daarbij een onderdeel van de toepassing, niet de eigenaar van de workflow. Een categorie kiezen is bijvoorbeeld niet hetzelfde als bepalen wat er daarna met een ticket moet gebeuren.

## De grens is juist het nuttige deel

Gebruik deze API dus voor vragen met vooraf gedefinieerde antwoorden: binair, multiple choice of een geordende schaal. Moet het model een mail opstellen, tekst samenvatten of een uitleg genereren? Dan hoort die taak bij een chat-model, niet bij de decision API.

Die grens helpt je de juiste vorm voor een AI-taak te kiezen. Als je alleen een keuze nodig hebt, is een open tekstantwoord mogelijk meer vrijheid dan je vraag vraagt. En als je juist tekst nodig hebt, past een vaste antwoordset niet. Dat is geen belofte dat een model altijd de gewenste keuze maakt; de API biedt een manier om de vraag en het resultaat als een begrensde, getypeerde interactie vorm te geven.

Een aandachtspunt voor wie dit wil verkennen: de API is experimenteel en de vorm kan veranderen. Begin dus met het concept—vaste antwoordruimte, `DecisionDefinition<T>`, `IDecisionClient`, `DecisionResponse<T>`—en controleer de actuele API voordat je er een duurzame integratie op baseert. Voor een eerste verkenning is de kernvraag simpel: wil je dat een model iets schrijft, of wil je dat het kiest uit antwoorden die jij al hebt afgebakend?