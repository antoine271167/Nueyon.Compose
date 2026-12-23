# Stel je vraag met vaste antwoorden: `IDecisionClient` in .NET

**Niet elke AI-taak vraagt om een gesprek. Soms wil je gewoon een afgebakend antwoord: valt dit verzoek in categorie A of B? Daarvoor is `IDecisionClient` bedoeld — een experimentele .NET-abstraction die een model van een provider een vraag laat beantwoorden binnen vooraf vastgelegde opties.**

`IDecisionClient` is dus niet zelf een model en ook geen complete chatinterface. De waarde zit in de duidelijke vorm van de vraag en het antwoord: je werkt met getypeerde vragen en responses, en bepaalt vooraf welke antwoorden mogelijk zijn. Dat kan een ja/nee-keuze zijn, een set categorieën of een geordende schaal.

Denk bijvoorbeeld aan een app die binnenkomende supportverzoeken indeelt. Je kunt het model vragen te kiezen uit *factuur*, *toegang* of *storing*, in plaats van het een open tekstvak te geven en te hopen dat het antwoord precies in je workflow past. De response kan ook probabilities voor de mogelijke antwoorden bevatten. Die geven aan hoe de opties zich tot elkaar verhouden; ze zijn geen bewijs dat het gekozen antwoord klopt en ook geen gekalibreerde confidence-score.

Dat onderscheid is praktisch belangrijk. Je applicatie bepaalt wat er met een antwoord gebeurt. Wil je een verzoek automatisch doorsturen, of juist laten nakijken wanneer de uitkomst niet overtuigend genoeg lijkt? Dan stel jij de drempel en de vervolgstap in. `IDecisionClient` neemt die beslissing niet zelfstandig over.

Voor schrijven of samenvatten is een begrensde keuze juist niet het juiste gereedschap: Microsoft wijst zulke open vragen toe aan chatmodellen. Het helpt om het verschil scherp te houden: vraag je om één antwoord uit een bekende set, of om nieuwe tekst?

Als je in een .NET-app een model wilt inzetten voor zo’n afgebakende vraag, is `IDecisionClient` een interessante abstraction om te verkennen. Houd wel rekening met het experimentele karakter: de API-vorm kan veranderen. Begin dus met een kleine toepassing en kijk of het type vraag en de manier waarop je de uitkomst verwerkt bij jouw workflow passen.