# Niet elke AI-vraag vraagt om een chat: kennismaken met `IDecisionClient`

**Wil je een model laten kiezen uit antwoorden die je zelf al hebt vastgelegd? Dan is een open chat niet altijd het juiste mentale model. `IDecisionClient` is een .NET-interface voor precies zo’n afgebakende vraag: je geeft mogelijke antwoorden op, en vraagt een model van een provider om ertussen te kiezen.**

Dat onderscheid is handig om scherp te hebben als je met Microsoft.Extensions.AI werkt. `IDecisionClient` is zelf geen model en neemt ook niet autonoom beslissingen. Het is de interface waarmee een applicatie een model kan bevragen voor een bounded decision: een antwoord binnen vooraf bepaalde grenzen.

## Van open vraag naar vaste opties

Bij een gewone chatvraag kan het antwoord open-ended zijn. Je vraagt bijvoorbeeld om een uitleg of samenvatting en verwacht tekst terug. Bij een bounded decision bepaal je eerst welke antwoorden überhaupt mogelijk zijn. De vraag kan een binaire keuze bevatten, een lijst met multiple-choice-opties of een geordende schaal.

Denk, als illustratie, aan een applicatie die een supportbericht wil indelen. Je kunt de mogelijke categorieën vooraf vastleggen en het model vragen er één te kiezen. Het gaat dan niet om een nieuwe tekst laten schrijven, maar om een antwoord binnen de set die je hebt gedefinieerd.

De types maken die begrenzing expliciet: je werkt met een gedefinieerde vraag en een getypeerd antwoord, in plaats van alleen met vrije tekst. Een response bevat bovendien probabilities voor de mogelijke antwoorden. Dat geeft informatie over de opties, maar is geen gevalideerde maat voor accuracy en garandeert niet dat de gekozen uitkomst juist is. De applicatie moet dus nog steeds bepalen hoe ze met zo’n antwoord omgaat.

## De interface bepaalt de taak

Het nuttige inzicht zit vooral in de grens tussen twee soorten werk. Als je applicatie een keuze uit vaste antwoorden nodig heeft, past een bounded-decision-interface bij die vraag. Wil je tekst laten schrijven, iets laten samenvatten of een uitleg laten genereren, dan zijn dat chat-modeltaken. Het zijn verschillende vormen van interactie, niet twee labels voor hetzelfde.

Voor .NET- en Azure-teams maakt dat de gewenste uitkomst concreter: eerst bepaal je of je vrije tekst of een keuze uit bekende antwoorden nodig hebt, en daarna kijk je naar de passende interface. Zo voorkom je dat een eenvoudige, begrensde vraag onnodig als schrijfopdracht wordt behandeld — of andersom.

`IDecisionClient` is experimenteel; de vorm van de API kan dus nog veranderen. Maar het idee is meteen bruikbaar om mee te nemen in je ontwerp: moet het model iets formuleren, of moet het kiezen uit mogelijkheden die jij al hebt vastgelegd? Dat is een kleine vraag die veel duidelijkheid geeft voordat je de rest van de integratie bouwt.