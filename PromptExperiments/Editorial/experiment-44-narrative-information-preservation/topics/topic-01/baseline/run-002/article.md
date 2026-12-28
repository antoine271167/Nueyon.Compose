# Een AI-vraag met vaste antwoorden? Kijk eens naar `IDecisionClient`

**Niet elke vraag aan een model hoeft uit te monden in een alinea tekst. Soms wil je gewoon één keuze uit een lijst — en die keuze netjes als getypeerd antwoord terugkrijgen. Daar is `IDecisionClient` voor: een .NET-interface om een providermodel vragen te stellen met vooraf bepaalde antwoordopties.**

Dat klinkt misschien als een klein detail, maar het helpt om eerst scherp te krijgen wat je applicatie eigenlijk aan een model vraagt. `IDecisionClient` is zelf geen model en ook geen autonome beslisser. Het is de .NET-abstraction waarmee je een provider-model een afgebakende vraag kunt voorleggen.

## Van vrije tekst naar een afgebakende keuze

Stel dat een applicatie een binnenkomend supportticket moet indelen. Je kunt het model vragen om een categorie te kiezen uit bijvoorbeeld *account*, *facturatie* of *technisch probleem*. Of je vraagt om een ja/nee-keuze, of een score op een geordende schaal.

Het belangrijke verschil met een open tekstprompt: de mogelijke antwoorden liggen van tevoren vast. De definitie van de vraag en het antwoord zijn getypeerd, zodat die begrenzing expliciet is. Een response kan bovendien probabilities voor de mogelijke antwoorden bevatten. Dat kan extra context geven bij een keuze, maar is geen garantie dat het gekozen antwoord klopt.

Voor ontwikkelaars is dat een bruikbare manier om de taak kleiner en duidelijker te maken. In plaats van achteraf een vrij tekstantwoord te ontleden, vraag je om een uitkomst binnen de opties die jouw toepassing kent. Bij een ticketindeling kan je applicatie vervolgens zelf bepalen wat er met die categorie gebeurt. Het model levert een antwoord op de afgebakende vraag; de applicatie blijft verantwoordelijk voor haar eigen regels en vervolgstappen.

## Niet elk probleem is een beslissing

Hier zit ook de grens van de interface. Wil je een ticket samenvatten, een antwoord laten schrijven of een onderwerp laten uitleggen, dan gaat het niet om kiezen uit vooraf gedefinieerde opties. Voor zulke open vragen verwijst Microsoft naar chatmodellen.

In één applicatie kunnen beide benaderingen dus naast elkaar bestaan: een beslissing-interface voor categoriseren of een vaste schaal, en een chatmodel voor uitleg of tekst. De kunst is niet om alles in één soort AI-aanroep te persen, maar om het type taak te kiezen dat past bij wat je nodig hebt.

Voor .NET- en Azure-teams is `IDecisionClient` daarom vooral interessant als je een model wilt inzetten voor een begrensde keuze en die grens ook in je code zichtbaar wilt maken. Eén kanttekening voor je architectuur: de API is experimenteel en de vorm kan veranderen. Zie het dus als een concept om te verkennen, niet als een stabiel contract waarop je zonder voorbehoud kunt bouwen.