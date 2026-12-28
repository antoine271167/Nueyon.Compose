# Een model een vraag stellen met vaste antwoorden: kennismaken met `IDecisionClient`

**Niet elke vraag aan een model vraagt om een alinea terug. Soms wil je juist één antwoord uit een afgebakende set — en daar is `IDecisionClient` voor bedoeld. Het geeft een .NET-app een getypeerde interface voor zulke vragen. Geen chatbot, geen autonome beslisser, maar een manier om een model een begrensde keuze voor te leggen.**

Stel: je bouwt tooling rond changes of alerts en wilt een model laten aangeven welk van een paar vooraf gekozen labels bij een melding past. Met een open chatvraag kun je om een toelichting vragen; met een bounded decision definieer je eerst welke antwoorden mogelijk zijn. De app kan vervolgens met een antwoord in die vorm verder werken. Dat verschil in taak is de kern van `IDecisionClient`.

## Van vraag naar afgebakend antwoord

`IDecisionClient` is een abstractie waarmee een .NET-app een vraag aan het model van een provider stelt. De interface is dus niet zelf het model. De vraag- en responstypen maken het afgebakende karakter concreet: je legt vooraf vast wat voor antwoord mogelijk is, en de response sluit daarop aan.

Dat kan heel eenvoudig zijn, zoals een keuze tussen ja en nee. Maar je kunt ook een lijst met opties aanbieden, of antwoorden op een geordende schaal laten plaatsen. In het voorbeeld van change-notities zou je bijvoorbeeld een kleine set categorieën kunnen definiëren. Het model hoeft dan niet zelf een nieuw label te verzinnen; de vraag draait om kiezen binnen de opties die je hebt opgegeven.

Een response kan bovendien probabilities bevatten voor mogelijke antwoorden. Zie die als informatie over de mogelijke keuzes, niet als een garantie dat het gekozen antwoord klopt. De API maakt een antwoord dus beter begrensd en gestructureerd; daarmee verdwijnt de noodzaak niet om te bepalen wat je applicatie met dat antwoord doet.

## Niet ieder modelwerk is een keuzevraag

Hier zit ook een nuttige grens. Microsoft onderscheidt bounded decisions van open vragen zoals schrijven, samenvatten en uitleg geven. Voor dat soort open-ended taken verwijst Microsoft naar chatmodellen. Wil je in dezelfde applicatie bijvoorbeeld eerst een samenvatting en daarna een keuze uit vaste categorieën, dan kunnen chat- en decisionmodellen dus naast elkaar worden ingezet.

Dat is een praktisch onderscheid om tijdens het ontwerpen scherp te houden: vraag je om een antwoord binnen een vooraf bepaalde set, of verwacht je vrije tekst? Een getypeerde decision-interface past bij het eerste. Voor het tweede is een chatmodel volgens Microsoft de aangewezen route. Het is geen universele regel voor elke toepassing, maar wel een heldere manier om de API’s en hun bedoelde taken uit elkaar te houden.

Voor .NET- en Azure-teams is vooral die expliciete vorm interessant. Je kunt de toegestane antwoorden onderdeel maken van de vraag in plaats van achteraf vrije tekst te moeten interpreteren. Dat maakt `IDecisionClient` het verkennen waard als je een concrete, begrensde modelvraag hebt — en niet zomaar “iets met AI” aan een workflow wilt hangen.

Wel met een voetnoot: de API is experimenteel en de vorm kan veranderen. Zie de huidige interface daarom als een idee om mee te experimenteren, niet als een contract waarop je blind je volgende grote refactor baseert.