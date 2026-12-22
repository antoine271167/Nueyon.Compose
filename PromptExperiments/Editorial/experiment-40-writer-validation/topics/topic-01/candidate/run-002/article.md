# Een model dat kiest uit jouw opties: maak kennis met `IDecisionClient`

**Niet elke vraag aan een AI-model vraagt om een alinea tekst. Soms wil je weten of een melding urgent is, welke categorie een verzoek krijgt of waar iets op een schaal valt. `IDecisionClient` biedt .NET-applicaties een typed interface voor precies dat soort begrensde vragen.**

De naam kan klinken alsof je een kant-en-klare beslisser toevoegt aan je applicatie. Dat is niet wat deze interface is: `IDecisionClient` is een abstractie waarmee een .NET-app een providermodel aanroept. De applicatie stelt de vraag en bepaalt vooraf welke antwoorden mogelijk zijn. Het model levert een antwoord uit die set terug, eventueel met waarschijnlijkheden voor de opties.

Dat onderscheid is handig als je modeluitvoer verderop in gewone applicatiecode wilt gebruiken. Denk aan een inkomend supportverzoek dat je wilt indelen als *facturatie*, *technisch probleem* of *anders*. Of een melding die op een vooraf bepaalde schaal wordt ingedeeld. In plaats van vrije tekst te verwerken, werk je met een antwoordtype en opties die je vooraf hebt vastgelegd.

In grote lijnen ziet de interactie er zo uit: je definieert een vraag en de toegestane antwoorden, stuurt die via de client naar een providermodel en ontvangt een getypeerd antwoord. De precieze API-vorm is experimenteel en kan veranderen; zie dit dus als het concept, niet als code die je zonder controle kunt overnemen.

Een model kan bijvoorbeeld aangeven dat *technisch probleem* waarschijnlijker is dan *facturatie*. Die waarschijnlijkheden zijn nuttige uitvoer om mee te werken, maar geen bewijs dat het antwoord klopt en ook niet automatisch een gekalibreerde confidence-score. Als je applicatie een antwoord automatisch verwerkt, zijn de grenswaarden daarvoor jouw keuze. Je kunt ook besluiten om onduidelijke gevallen door te sturen voor menselijke beoordeling.

Daar zit meteen de praktische grens. `IDecisionClient` maakt je applicatie niet zelfstandig beslissingsbevoegd; het geeft haar een manier om een model om een antwoord binnen vooraf ingestelde grenzen te vragen. Dat kan goed passen bij classificatie of keuzes op een vaste schaal, waar vrije formuleringen juist extra verwerking zouden vragen.

Wil je het model een uitleg laten schrijven, een tekst laten samenvatten of een open gesprek voeren? Microsoft maakt daarvoor het onderscheid met chatmodellen: die zijn bedoeld voor open-ended teksttaken. `IDecisionClient` is dus geen algemene chatinterface, maar een gerichte bouwsteen voor vragen met vooraf bepaalde antwoorden. Juist die beperking maakt het idee interessant: je bepaalt eerst wat de applicatie kan verwerken, en vraagt het model daarna om binnen die ruimte mee te denken.