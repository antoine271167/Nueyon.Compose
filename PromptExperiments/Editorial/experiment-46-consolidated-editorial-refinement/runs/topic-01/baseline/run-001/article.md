# Een chatbot is niet altijd het juiste model: maak keuzes met `IDecisionClient`

**Niet elke AI-taak vraagt om een mooi geschreven alinea. Soms wil je gewoon een ticket indelen, een ja-of-nee-vraag beantwoorden of een score op een vaste schaal krijgen. Voor dat soort afgebakende vragen biedt .NET `IDecisionClient`: een gedeelde interface om een model van een provider aan te roepen met vooraf bepaalde antwoordmogelijkheden. Geen model op zichzelf, en zeker geen autonome collega die beslissingen voor je neemt.**

## Geef het model een afgebakende vraag

Met `GetDecisionAsync` stuur je vragen én input naar het model en ontvang je antwoorden terug. Het verschil zit in de vorm van die vragen: de mogelijke antwoorden liggen vooraf vast. De ondersteunde vormen zijn onder meer binair, multiplechoice en een geordende schaal. Microsoft beschrijft ook kansen voor mogelijke antwoorden; bij een schaal kun je daarmee bijvoorbeeld een verwachte score berekenen. [Microsoft: introductie van `IDecisionClient`](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/)

Dat maakt de uitkomst makkelijker te verwerken in gewone applicatielogica dan een vrij tekstantwoord dat je eerst nog moet interpreteren. Niet omdat het model daarmee automatisch gelijk heeft, maar omdat je vooraf bepaalt wát voor antwoord je vraagt.

De types helpen die structuur in C# vast te leggen. Met `DecisionDefinition<T>` definieer je vragen op basis van een record; `DecisionResponse<T>` geeft je een getypeerd resultaat terug. De interface, vraagdefinitie en response vormen samen dus de brug tussen jouw applicatie en het model van een provider. [Release notes voor .NET Extensions](https://github.com/dotnet/extensions/releases/tag/v11.1.0) · [Voorbeelden](https://github.com/luisquintanilla/dotnet-decision-samples)

## Van supportticket naar gestructureerd resultaat

Een gepubliceerd voorbeeld past dit toe op supporttickets. Eén aanvraag vraagt om de categorie van het ticket, de kans dat de klant om terugbetaling vraagt en een urgentiescore. Dat zijn drie verschillende soorten vragen over dezelfde input: een keuze uit categorieën, een kans en een score op een schaal. [Bekijk `01-decide.cs`](https://github.com/luisquintanilla/dotnet-decision-samples)

Voor een ticketsysteem is dat een herkenbare toepassing: je kunt zulke velden vervolgens gebruiken in de verdere afhandeling van een ticket. Wel blijft de kans een modeluitkomst; het voorbeeld is geen validatie dat die kans gekalibreerd is of dat de classificatie in jouw toepassing nauwkeurig zal zijn. Dat moet je niet aflezen uit een demo.

## Wanneer kies je dit — en wanneer juist niet?

De grens is handig om scherp te houden. Wil je dat een model een e-mail opstelt, een document samenvat of iets uitlegt? Dan past een chatmodel beter. Wil je een antwoord uit een vooraf gedefinieerde ruimte, zoals een categorie of score? Dan is een decision model bedoeld voor dat soort gestructureerde beslissingen. Je kunt beide combineren: eerst tekst laten samenvatten met een chatmodel, daarna een afgebakende vraag stellen met `IDecisionClient`. [Microsoft: wanneer gebruik je een decision model?](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/)

Een praktische kanttekening voordat je ermee experimenteert: de API is gemarkeerd als experimenteel (`MEAI001`) en de vorm kan veranderen. Behandel haar dus niet als een stabiel contract, en ga er niet van uit dat iedere provider dezelfde mogelijkheden of resultaten biedt. Maar als je AI wilt inzetten voor concrete keuzes in een .NET-app, is `IDecisionClient` een interessante manier om de vraag — en het antwoord — netjes begrensd te houden.