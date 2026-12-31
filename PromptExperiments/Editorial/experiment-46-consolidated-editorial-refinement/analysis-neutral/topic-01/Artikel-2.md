# Geen chatbot, maar een nette keuze: maak kennis met `IDecisionClient`

**Een supportticket binnen, drie vragen die je telkens moet beantwoorden: in welke categorie valt het, vraagt de klant waarschijnlijk om geld terug, en hoe urgent is het? Voor dit soort afgebakende keuzes is `IDecisionClient` bedoeld. Het is geen nieuw model en ook geen autonome collega, maar een gedeelde .NET-interface om een model van een provider zulke vragen voor te leggen.**

## Van losse tekst naar getypeerde antwoorden

De kern is het onderscheid tussen een open vraag en een vraag met een vooraf bepaalde antwoordruimte. Bij `IDecisionClient` geef je vragen én input mee aan `GetDecisionAsync`; je krijgt antwoorden terug. De vragen kunnen bijvoorbeeld binair zijn, meerkeuze bieden of een geordende schaal gebruiken.

Dat idee is ook terug te zien in de typen. Met `DecisionDefinition<T>` definieer je een beslissing op basis van een C#-record. Het bijbehorende `DecisionResponse<T>` geeft je een ingevuld resultaat terug. Je beschrijft dus niet alleen een prompt en krijgt daarna een lap tekst die je zelf moet ontleden: de vorm van de vraag en die van het antwoord zijn getypeerd.

In het gepubliceerde support-ticketvoorbeeld worden drie dingen in één request gevraagd: de categorie van het ticket, de kans dat de klant om een refund vraagt en een urgentiescore. Dat is herkenbaar werk voor teams die inkomende meldingen routeren of prioriteren. De response kan ook kansen voor mogelijke antwoorden bevatten. Zie die niet als gekalibreerde kansberekeningen of als bewijs dat jouw toepassing goed presteert: het voorbeeld laat zien hoe de API gebruikt kan worden, niet hoe nauwkeurig een specifieke toepassing is.

Bij een geordende schaal kan zo’n antwoord bovendien worden gebruikt om een verwachte score te berekenen. Dat maakt een schaal bruikbaar wanneer één label te grof is, maar je wel een begrensd antwoord wilt. Welke mogelijkheden en resultaten je krijgt, kunnen per provider verschillen.

## Weet wanneer je moet chatten

De grens is belangrijker dan de naam. Een categorie kiezen, een ja/nee-vraag beantwoorden of urgentie inschatten past bij een decision model. Een document samenvatten, een uitleg schrijven of een open vraag beantwoorden past bij een chatmodel. Een applicatie kan beide combineren: eerst een ticket classificeren, daarna eventueel een chatmodel vragen een antwoord voor de klant op te stellen.

Die scheiding helpt je nadenken over wat je van een model vraagt en wat je van de output verwacht. Als de mogelijke antwoorden vooraf te benoemen zijn, is een getypeerde beslissing een interessante vorm om te verkennen. Als je een vrije tekstreactie nodig hebt, kijk dan naar chat.

`IDecisionClient` is een experimentele API (`MEAI001`); de vorm kan dus nog veranderen. Dat is een goede reden om de [introductie van Microsoft](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) en de [voorbeelden](https://github.com/luisquintanilla/dotnet-decision-samples) te bekijken vóór je ermee bouwt. Niet omdat ieder ticket nu een AI-project nodig heeft, maar omdat het onderscheid tussen “kies uit deze antwoorden” en “schrijf iets nieuws” een verrassend praktisch ontwerpidee is.