# Een model laten kiezen: maak kennis met `IDecisionClient` voor .NET

**Niet elke vraag aan een model vraagt om een alinea tekst. Soms wil je gewoon een categorie, een keuze uit een lijst of een score. `IDecisionClient` is een .NET-abstrahering voor precies dat soort afgebakende vragen — en het helpt om die grens scherp te houden.**

Als je Microsoft.Extensions.AI verkent, kom je verschillende manieren tegen om vanuit een .NET-app met modellen te werken. `IDecisionClient` is daarbij niet het model zelf, maar een gedeelde interface om een providermodel aan te roepen. Met `GetDecisionAsync` geef je vragen en invoer mee en ontvang je antwoorden. De interface scheidt dus de manier waarop je een beslissing aanvraagt van het model dat erachter zit. [Meer over de introductie](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) · [De abstraheringen](https://github.com/dotnet/extensions/releases/tag/v11.1.0)

## Van vrije tekst naar een afgebakend antwoord

Het idee wordt concreet met de getypeerde bouwstenen `DecisionDefinition<T>` en `DecisionResponse<T>`. Je kunt een vraag definiëren aan de hand van een C#-record en het antwoord als getypeerde response ontvangen. In plaats van een prompt die vraagt om “iets nuttigs” terug te schrijven, geef je aan welke antwoorden binnen de vraag passen.

Denk aan een supportticket. Eén request kan vragen om een categorie, de kans dat een refund passend is en een urgentiescore. Dat zijn verschillende soorten uitkomsten, maar elk heeft een begrensde vorm: een categorie, een waarschijnlijkheid of een score. De voorbeelden omvatten ja/nee-keuzes, een keuze uit meerdere opties en geordende schalen. Bij mogelijke antwoorden kunnen ook waarschijnlijkheden worden teruggegeven. [Bekijk de decision-samples](https://github.com/luisquintanilla/dotnet-decision-samples), waaronder [`01-decide.cs`](https://github.com/luisquintanilla/dotnet-decision-samples).

Dat getypeerde contract maakt de uitkomst makkelijker te verwerken in applicatiecode dan een willekeurige lap tekst. Maar een waarschijnlijkheid is geen garantie dat het antwoord klopt — en het voorbeeld bewijst niets over nauwkeurigheid op jouw tickets. Je applicatie bepaalt nog steeds wat ze met de uitkomst doet. Bij een urgente case kun je bijvoorbeeld een reviewstap inbouwen; dat is een mogelijke toepassing, geen gedrag dat de interface vanzelf levert.

## Wanneer is dit níét het juiste gereedschap?

De taak is de handige vuistregel. Wil je een bestaande tekst samenvatten, een uitleg laten schrijven of een open vraag in natuurlijke taal beantwoorden, dan is een chatmodel daarvoor bedoeld. Een decision model past wanneer de mogelijke antwoorden vooraf afgebakend zijn. Eén applicatie kan beide gebruiken: eerst tickets indelen, daarna eventueel een chatmodel inzetten om een uitleg op te stellen. [De uitleg over wanneer je welk model gebruikt](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) maakt dat onderscheid expliciet.

Voor .NET- en DevOps-teams is vooral die afbakening nuttig: niet ieder modelprobleem is een chatbotprobleem. Als je een workflow hebt die steeds een beperkt aantal velden uit tekst moet halen of invullen, is `IDecisionClient` een interessante interface om verder te bekijken. Houd wel rekening met de status: de API is experimenteel en kan nog veranderen. Begin dus met de [release-informatie](https://github.com/dotnet/extensions/releases/tag/v11.1.0) en bekijk de samples voordat je er een vaste contractlaag omheen bouwt.

Kortom: gebruik chat voor open tekst, decisions voor keuzes met vooraf bepaalde vormen. Dat klinkt bescheiden, maar het is een heel bruikbare manier om je modelintegratie beter te laten passen bij het werk dat je applicatie daadwerkelijk moet doen.