# Een modelvraag met vangrails: kennismaken met `IDecisionClient`

**Niet elke vraag aan een AI-model vraagt om een alinea terug. Soms wil je alleen een antwoord uit een vaste set opties. `IDecisionClient` is een experimentele .NET-abstractie voor precies dat soort afgebakende vragen.**

Bij een open chatvraag kan een model tekst schrijven of samenvatten. Maar stel dat je applicatie een keuze nodig heeft: *valt dit verzoek in categorie A, B of C?* Dan is een vrij geformuleerd antwoord niet altijd handig. Microsoft maakt daarom onderscheid tussen zulke begrensde keuzes en taken als schrijven en samenvatten, waarvoor chatmodellen bedoeld zijn.

## Jij bepaalt de antwoordruimte

Met `IDecisionClient` kan een .NET-applicatie een vraag aan een providermodel stellen en het antwoord laten aansluiten op vooraf gedefinieerde mogelijkheden. Die mogelijkheden kunnen bijvoorbeeld twee opties zijn, een lijst met keuzes of een geordende schaal. De vraag- en responsetypen maken die rol concreet: de applicatie levert een afgebakende vraag aan en krijgt een getypeerd antwoord terug.

Denk, als illustratie, aan een systeem dat binnenkomende verzoeken wil indelen als ‘technisch’, ‘administratief’ of ‘anders’. De opties liggen dan vooraf vast; het model hoeft geen nieuwe categorie te bedenken. Dat maakt de vorm van de uitkomst beter passend bij een applicatie die met een beperkte set antwoorden werkt. Het zegt op zichzelf niets over de juistheid van het gekozen antwoord.

Een model kan ook probabilities voor mogelijke antwoorden teruggeven. Die waarden kunnen nuttig zijn als extra informatie bij het verwerken van de uitkomst, maar zijn niet automatisch gekalibreerde confidence en bewijzen niet dat het antwoord klopt. Als je applicatie bijvoorbeeld sommige gevallen automatisch afhandelt en andere doorstuurt, bepaalt de applicatie zelf eventuele drempels en vervolgstappen. `IDecisionClient` neemt die beslissingen niet zelfstandig over.

## Geen chatinterface — en nog experimenteel

De belangrijkste ontwerpkeuze is dus niet “AI in je app”, maar: **is de gewenste uitkomst een antwoord uit vooraf bepaalde opties, of vrije tekst?** Voor het eerste past een bounded decision-call; voor open-ended schrijven en samenvatten verwijst Microsoft naar chatmodellen. Dat onderscheid helpt voorkomen dat je een afgebakende classificatievraag behandelt alsof je een gesprekspartner nodig hebt.

Wel belangrijk voor wie dit in een .NET-project wil proberen: `IDecisionClient` is experimenteel. De API-vorm kan veranderen, dus bouw er niet op alsof het al een stabiel contract is. Als concept is het interessant omdat het een modelaanroep expliciet begrenst: jij definieert de vraag en mogelijke antwoorden, terwijl je applicatie verantwoordelijk blijft voor wat er daarna gebeurt. Een kleine, duidelijke keuzevraag is een prima plek om dat idee verder te verkennen.