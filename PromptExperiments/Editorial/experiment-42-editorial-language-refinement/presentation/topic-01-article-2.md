# Geen chatbot voor alles: maak kennis met `IDecisionClient`

**Een model vragen om een keuze te maken uit opties die jij vooraf hebt bepaald: dat is een ander soort werk dan vragen om een tekst te schrijven. `IDecisionClient` is een experimentele .NET-interface voor precies dat afgebakende soort vraag.**

De naam klinkt misschien alsof je er een autonome beslisser mee in je applicatie zet. Zo werkt het niet: `IDecisionClient` is geen model, maar een interface waarmee een .NET-app een providermodel een vraag kan stellen. Jij bepaalt wat je vraagt én welke antwoorden mogelijk zijn.

## Van vraag naar een begrensd antwoord

De antwoorden kun je getypeerd definiëren. Dat kan bijvoorbeeld als een ja/nee-keuze, als een keuze uit een lijst, of als een geordende schaal. Bij de mogelijke antwoorden zijn ook probabilities beschikbaar.

Stel dat je een interne tool bouwt die een binnenkomend verzoek onder één van drie vooraf gekozen labels moet plaatsen. Je kunt de vraag en die drie opties afbakenen, en de client om een keuze vragen. Dat is een illustratief scenario, geen garantie dat een model elk verzoek juist indeelt. Het voordeel van de vorm is vooral dat de mogelijke uitkomsten vooraf duidelijk zijn: je vraagt niet om een vrije alinea die je applicatie daarna zelf moet ontleden.

Die probabilities moet je overigens niet lezen als gekalibreerde zekerheid of bewijs dat het gekozen antwoord klopt. Ze horen bij de mogelijke antwoorden, maar vertellen op zichzelf niet of een antwoord waar is. Dat onderscheid is belangrijk zodra je modeluitvoer gebruikt in applicatielogica.

## Niet elk modelprobleem is een keuzevraag

De grens van `IDecisionClient` is meteen ook de nuttigste manier om te bepalen of het past. Als je vooraf weet welke antwoorden toegestaan zijn, is een bounded decision een logisch gebruik. Wil je juist dat een model iets schrijft, samenvat of uitlegt, dan verwijst Microsoft ontwikkelaars naar chatmodellen. Dat is geen wedstrijd tussen twee interfaces; het zijn verschillende soorten opdrachten.

Voor C#- en Azure-teams is dit een interessante bouwsteen om in gedachten te houden wanneer modeluitvoer onderdeel wordt van een bestaande workflow. Begin met de vraag: kan ik de mogelijke antwoorden vooraf benoemen? Zo ja, dan is `IDecisionClient` het verkennen waard. Houd wel rekening met de experimentele status: de API-vorm is nog niet definitief, dus behandel haar niet als een vaststaande basis voor je ontwerp.