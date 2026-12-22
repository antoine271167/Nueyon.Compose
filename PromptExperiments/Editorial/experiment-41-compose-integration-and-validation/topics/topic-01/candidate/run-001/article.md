# Een AI-vraag met antwoordopties: kennismaken met `IDecisionClient`

**Niet elk AI-vraagstuk vraagt om een chatbot die een alinea terugschrijft. Soms wil je in je .NET-app juist één afgebakende keuze maken uit antwoorden die jij vooraf hebt bepaald. Daarvoor is `IDecisionClient` bedoeld: een interface om via een provider diens model zulke vragen te stellen.**

De interface is dus niet zelf een model en neemt ook niet zelfstandig beslissingen namens je applicatie. Jij definieert de vraag en de mogelijke antwoorden; het model van de provider geeft een antwoord binnen die grenzen. Die afbakening maakt het idee interessant voor ontwikkelaars die AI willen inzetten zonder meteen een open gesprek aan hun applicatie toe te voegen.

## Van vraag naar getypeerd antwoord

Een vraag kan bijvoorbeeld een ja/nee-keuze zijn, een selectie uit meerdere opties of een positie op een geordende schaal. De antwoorden zijn getypeerd, zodat de vraag en de reactie niet alleen uit vrije tekst bestaan. Bij mogelijke antwoorden kunnen ook bijbehorende waarschijnlijkheden worden weergegeven.

Denk bijvoorbeeld aan een *hypothetische* toepassing die binnenkomende supporttickets indeelt in vooraf gekozen categorieën. De applicatie bepaalt eerst welke categorieën toegestaan zijn en stelt daarover een begrensde vraag aan het model. Dat kan beter passen bij een vaste indeling dan een opdracht als “schrijf iets over dit ticket”, waarbij de uitkomst juist open tekst is. Het voorbeeld zegt natuurlijk niets over de kwaliteit van een specifieke provider of over hoe goed diens model tickets zou indelen; dat hangt niet af te leiden uit de interface alleen.

Ook waarschijnlijkheden moet je bescheiden lezen. Ze zijn geen gekalibreerde maat voor vertrouwen en bewijzen niet dat een antwoord klopt. Een uitkomst blijft dus iets waar je applicatie passend mee om moet gaan, niet een stempel “zeker waar”.

## Niet voor elk AI-klusje

De grens van `IDecisionClient` is meteen een nuttige ontwerpaanwijzing. Voor begrensde vragen met vooraf vastgelegde antwoorden is deze aanpak bedoeld. Voor open taken zoals schrijven, samenvatten of uitleggen verwijst Microsoft naar chatmodellen. Dat maakt de ene aanpak niet beter dan de andere: ze richten zich op verschillende soorten werk, en providers hoeven niet dezelfde mogelijkheden of resultaten te leveren.

`IDecisionClient` is experimenteel, dus de API-vorm staat niet vast. Zie het daarom als een gerichte mogelijkheid om te verkennen, niet als een definitieve bouwsteen waarop je blind kunt vertrouwen. Voor .NET- en Azure-teams is het vooral een bruikbaar concept om in gedachten te houden: als je probleem eigenlijk een keuze uit bekende opties is, kan een begrensde vraag een natuurlijker startpunt zijn dan een chatbot.