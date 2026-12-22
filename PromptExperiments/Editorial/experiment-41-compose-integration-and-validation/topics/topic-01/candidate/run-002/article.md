# Een modelvraag met vaste antwoordopties: maak kennis met `IDecisionClient`

**Niet elke vraag aan een AI-model vraagt om een alinea tekst. Soms wil je gewoon weten in welke vooraf bepaalde categorie iets valt. `IDecisionClient` biedt .NET-applicaties een getypeerde manier om zo’n afgebakende vraag aan een providermodel te stellen — zonder het te verwarren met een chatinterface of een autonome beslisser.**

Stel, een applicatie ontvangt een supportmelding en moet die indelen als *technisch probleem*, *factuurvraag* of *anders*. Een chatmodel zou daar een antwoord over kunnen formuleren. Maar als je applicatie vooral een van precies die drie uitkomsten nodig heeft, is een open tekstantwoord niet altijd de handigste vorm.

Daar komt `IDecisionClient` in beeld. Het is een .NET-abstrahering voor een aanroep van een providermodel. Je definieert een vraag met mogelijke antwoorden; de applicatie krijgt een getypeerde respons terug. De interface is dus de manier waarop je de modelaanroep in je applicatie vormgeeft — niet zelf een model en ook geen complete AI-assistent.

## Van open vraag naar begrensde keuze

De kern is dat je de antwoorden vooraf afbakent. Dat kan bijvoorbeeld met een ja/nee-keuze, een lijst met opties of een geordende schaal. Het model beoordeelt de vraag binnen die gegeven mogelijkheden, in plaats van zelf een vrij antwoord te schrijven.

In het voorbeeld zou je de melding dus kunnen laten beoordelen aan de hand van de drie categorieën. De respons kan aangeven welke antwoorden mogelijk zijn en er waarschijnlijkheden bij geven. Zo’n uitkomst past beter bij een vaste vervolgstap in je applicatie dan een stukje proza dat je eerst nog moet interpreteren.

Die waarschijnlijkheden moet je wel precies goed lezen: ze zijn geen gekalibreerde confidence-score en geen bewijs dat het antwoord klopt. Ze geven geen garantie dat de gekozen categorie juist is. Als je op basis van de uitkomst automatisch iets wilt doen, bepaalt je applicatie zelf welke drempels daarvoor gelden — en wanneer een melding beter naar een medewerker gaat. De modelaanroep levert informatie; de toepassing bepaalt wat ermee gebeurt.

## Niet iedere AI-taak is een beslissing

Dat onderscheid maakt de keuze van de interface een stuk duidelijker. Voor een beperkte classificatie of een keuze uit vaste opties kan een beslisinterface passend zijn. Vraag je het model om een e-mail op te stellen, een document samen te vatten of een onderwerp vrij uit te leggen, dan past een chatmodel beter. Dat zijn open-eindetaken, geen keuzes uit een vooraf vastgelegde antwoordset.

Voor .NET- en Azure-teams is die afbakening nuttig: ze helpt je eerst de vorm van het gewenste resultaat te bepalen, vóór je nadenkt over wat je ermee bouwt. Is het antwoord een van een paar bekende opties, of heb je juist tekst nodig? Dat lijkt een kleine ontwerpvraag, maar ze voorkomt dat je een vrij chatantwoord inzet waar je applicatie een voorspelbare structuur verwacht.

`IDecisionClient` is experimenteel; de API-vorm kan dus veranderen. Zie het daarom als een interessante abstractie om te verkennen, niet als een belofte van een stabiele interface. Maar het idee erachter is helder: geef een model een begrensde vraag, verwerk de getypeerde uitkomst in je eigen applicatie en houd de uiteindelijke beslissing waar die hoort — bij jouw software en de regels die jij daarvoor bepaalt.