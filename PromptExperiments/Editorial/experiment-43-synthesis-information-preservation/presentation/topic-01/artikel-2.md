# Een model een keuze laten maken? Maak de vraag eerst begrensd

**Niet elke AI-vraag vraagt om een lap tekst. Soms wil je gewoon weten: valt dit in categorie A of B? Daarvoor is `IDecisionClient`: een experimentele .NET-interface om een provider-model begrensde vragen te stellen — geen model op zichzelf en zeker geen autonome beslisser.**

Stel: in een applicatie komt een melding binnen en je wilt die voorlopig indelen als *incident*, *vraag* of *anders*. Met een open chatvraag kan een model daar een uitleg over schrijven. Met een beslisvraag leg je de mogelijke antwoorden vooraf vast. Dat maakt de bedoeling concreter: je vraagt niet om een vrije analyse, maar om een keuze binnen een afgebakende set.

## Antwoorden met een vaste vorm

`IDecisionClient` draait om getypeerde definities en responses. Je beschrijft een vraag met een vooraf bepaalde antwoordvorm. Dat kan een binaire keuze zijn, een meerkeuzevraag of een geordende schaal. De response geeft vervolgens kansen voor de mogelijke antwoorden terug.

In het meldingenvoorbeeld zijn de opties dus *incident*, *vraag* en *anders*. Bij een binaire vraag kan het bijvoorbeeld gaan om *wel* of *niet*. Een geordende schaal past weer bij een vraag met een vaste rangorde. De precieze opties hangen af van wat je wilt weten; het belangrijke punt is dat ze niet achteraf uit een vrije tekst hoeven te worden afgeleid.

Voor .NET-ontwikkelaars is die combinatie van een gedefinieerde vraag en een getypeerd antwoord een nuttig denkmodel: je kunt vooraf bepalen welke uitkomsten je applicatie verwacht. Dat maakt de interface interessant om te verkennen wanneer een taak echt neerkomt op kiezen uit bekende mogelijkheden. De teruggegeven kansen geven daarbij informatie over de opties, maar zijn geen garantie dat de keuze in jouw toepassing klopt. Laat zo’n uitkomst dus niet automatisch doorgaan voor een bewezen beslissing.

## Niet iedere AI-taak is een beslisvraag

De grens is eenvoudig: voor een begrensde keuze past de decision-interface; voor open teksten schrijven of samenvatten gebruik je een chatmodel. Een verzoek als “vat deze melding samen” heeft immers geen vooraf vastgelegde antwoordopties. “Welke van deze drie categorieën past?” wel.

Dat onderscheid helpt ook bij het ontwerpen van een AI-stap in een bestaande .NET- of Azure-applicatie: begin bij de vorm van de gewenste uitkomst. Wil je tekst, of een keuze uit opties? `IDecisionClient` is bedoeld voor dat tweede geval. De interface is experimenteel en kan nog veranderen, dus behandel de vorm ervan niet als een vaste API-belofte. Maar als je een AI-vraag wilt afbakenen in plaats van een open gesprek te voeren, is dit een interessante bouwsteen om verder te bekijken.