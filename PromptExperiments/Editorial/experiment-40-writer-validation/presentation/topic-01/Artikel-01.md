# Een AI-vraag met vooraf bepaalde antwoorden: kennismaken met `IDecisionClient`

**Niet elke AI-taak vraagt om een chatbot. Soms wil je in je .NET-app gewoon een model een afgebakende vraag stellen, met antwoorden die je zelf al hebt bepaald. Daarvoor is `IDecisionClient` bedoeld: een interface om een model van een provider aan te spreken, geen model en ook geen autonome beslisser.**

Het verschil zit in de vorm van de vraag. Vraag je een model om een mail te schrijven of een tekst samen te vatten, dan laat je het vrij formuleren. Met `IDecisionClient` definieer je juist een beperkte set mogelijke antwoorden. De toepassing kan de vraag en antwoordmogelijkheden typeren, zodat het resultaat aansluit op een herkenbare keuze in je code.

Denk bijvoorbeeld aan een supportticket dat een categorie moet krijgen: *facturatie*, *inloggen* of *anders*. Of aan een eenvoudige ja/nee-vraag, of een beoordeling op een geordende schaal. In plaats van een vrij tekstueel antwoord vraag je het model dus om binnen die vooraf bepaalde mogelijkheden te kiezen. Bij de mogelijke antwoorden horen ook waarschijnlijkheden.

Dat maakt deze aanpak interessant voor taken waarbij je applicatie al weet welke uitkomsten ze kan verwerken. In een hypothetische ticketworkflow kan de toepassing de keuze gebruiken om een ticket naar een passende volgende stap te leiden. De interface biedt daarbij een gestructureerde manier om de vraag en het antwoord te modelleren; de toepassing blijft verantwoordelijk voor wat ze met die uitkomst doet.

Die waarschijnlijkheden moet je niet lezen als gekalibreerde zekerheid of als bewijs dat een antwoord klopt. Ze geven op zichzelf geen garantie dat de gekozen categorie juist is. En omdat `IDecisionClient` een abstractie is voor het aanroepen van een providermodel, volgt daar niet uit dat elke provider dezelfde mogelijkheden of resultaten biedt. Wie deze interface inzet, moet dus rekening houden met de gekozen provider en met de gevolgen van een verkeerde keuze.

De grens van de interface is minstens zo nuttig als de toepassing ervan. Voor open opdrachten zoals schrijven, samenvatten of uitleg geven, verwijst Microsoft ontwikkelaars naar chatmodellen. Een vooraf bepaalde antwoordset past daar immers niet vanzelfsprekend bij. `IDecisionClient` is geen betere chatinterface, maar een gerichter gereedschap voor een ander soort vraag.

Houd ook rekening met de status: de API is experimenteel, dus de vorm ervan kan nog veranderen. Toch is het idee eenvoudig te herkennen: als je applicatie een model iets wil laten classificeren of kiezen uit bekende opties, is dit een concept om te verkennen. Niet als vervanging van je beslislogica, maar als een afgebakende manier om een model in die logica een rol te geven.