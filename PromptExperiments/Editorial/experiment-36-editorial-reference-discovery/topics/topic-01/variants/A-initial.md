# IDecisionClient: een getypeerde .NET-interface voor beslissingen met AI

**Microsoft introduceerde IDecisionClient als experimentele abstractie voor modellen die gesloten vragen beantwoorden. De API biedt .NET-ontwikkelaars een manier om zulke beslissingen te beschrijven en op te vragen — maar neemt niet weg dat applicaties zelf de uitkomsten moeten beoordelen en afhandelen.**

Op 15 december 2026 introduceerde Microsoft **IDecisionClient** in een artikel op het .NET Blog. De interface maakt deel uit van Microsoft.Extensions.AI en is bedoeld voor zogeheten *decision models*: modellen die een keuze maken uit vooraf vastgelegde antwoorden. De API is experimenteel. De vorm ervan kan dus nog veranderen. [Microsofts introductie](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) en de release notes van [dotnet/extensions 11.1.0](https://github.com/dotnet/extensions/releases/tag/v11.1.0) vermelden voor de nieuwe API’s de diagnosecode **MEAI001**.

## Geen nieuw model, maar een programmeerlaag

IDecisionClient is geen zelfstandig AI-model. Het is een gedeelde programmeerinterface waarmee een applicatie een modelaanroep kan doen. Een implementatie koppelt die interface aan een provider; de applicatie kan daarmee tegen een gemeenschappelijke laag programmeren in plaats van rechtstreeks tegen één providerspecifieke API. [Microsoft.Extensions.AI.Abstractions](https://packages.nuget.org/packages/Microsoft.Extensions.AI.Abstractions/) bevat de interface.

Een *decision model* krijgt invoer en beantwoordt gesloten vragen. Dat is anders dan een open chatvraag waarbij het model zelf een vrije tekstreactie opstelt. De toegestane antwoorden kunnen bijvoorbeeld ja of nee zijn, een keuze uit een reeks opties of een waarde op een geordende schaal. Het model kan kansen voor de antwoordmogelijkheden teruggeven. Bij een schaal kan zo’n verdeling worden gebruikt om een verwachte score te berekenen. [Microsoft beschrijft deze aanpak in de introductie](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/).

## Van C#-type naar beslisvraag

Microsoft.Extensions.AI voegt getypeerde API’s toe, waaronder `DecisionDefinition<T>` en `DecisionResponse<T>`. Daarmee kan een ontwikkelaar vragen beschrijven vanuit een C#-record en een ingevuld, getypeerd resultaat ontvangen. De release bevat daarnaast middleware, ondersteuning voor dependency injection en een OpenAI-adapter. De [release notes](https://github.com/dotnet/extensions/releases/tag/v11.1.0) en de [voorbeeldrepository](https://github.com/luisquintanilla/dotnet-decision-samples) laten zien hoe die onderdelen in het bredere API-aanbod passen.

De repository bevat onder meer een supportticketvoorbeeld. Daarin worden een categorie, de kans dat de klant een terugbetaling vraagt en een urgentiescore als beslissingen behandeld. Het voorbeeld laat zien hoe meerdere vooraf gedefinieerde vragen in één request kunnen worden gesteld. Het is een illustratie van de API, geen onafhankelijke test van de nauwkeurigheid van een model. [Bekijk het voorbeeld in de repository](https://github.com/luisquintanilla/dotnet-decision-samples).

Voor ontwikkelteams is vooral de vorm van de integratie relevant: het resultaat komt terug in een type dat bij de applicatie past, en de vragen zijn vooraf afgebakend. Dat kan helpen om AI-uitkomsten in een bestaande .NET-architectuur te verwerken. Het maakt een modeluitkomst echter niet automatisch betrouwbaar of geschikt om zonder controle te gebruiken.

## Kansen zijn geen garanties

Een applicatie kan een beslisresultaat bijvoorbeeld gebruiken om te bepalen of een ticket automatisch verder wordt verwerkt of aan een medewerker wordt doorgegeven. Maar de grens voor zo’n keuze moet de applicatie zelf bepalen. De beschikbare bronnen geven geen gevalideerde drempelwaarde en tonen niet aan dat een geretourneerd kanspercentage overeenkomt met de werkelijke juistheid op de eigen bedrijfsdata.

Ook de gedeelde interface maakt providers niet onderling gelijkwaardig. Modellen verschillen in hun mogelijkheden: niet elk model accepteert afbeeldingen of audio, het aantal toegestane opties kan begrensd zijn en een model kan weigeren een vraag te beantwoorden. Die gevallen vragen om expliciete afhandeling in de applicatie. Een andere provider kiezen garandeert evenmin dezelfde antwoorden, kwaliteit of mogelijkheden. [Microsoft bespreekt providerkeuze en weigeringen in de introductie](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/).

IDecisionClient is bovendien niet bedoeld als vervanging voor iedere AI-taak. Een document samenvatten, een vrije toelichting schrijven of een open vraag beantwoorden past eerder bij een chatmodel. Een applicatie kan beslissingen en chatfunctionaliteit combineren, maar het zijn verschillende soorten werk. En als gewone code — zoals een regel, lookup of patroon — een beslissing al betrouwbaar kan nemen, adviseert Microsoft die code te blijven gebruiken.

## Providers, versies en uitproberen

Microsoft beschrijft ondersteuning voor zowel gehoste als lokale modellen. De gekoppelde repository bevat lokale voorbeelden met een open decision model via Ollama en ook Azure-voorbeelden. Daardoor is een Azure-account niet voor iedere manier van uitproberen nodig. Dat betekent niet dat willekeurige chatmodellen automatisch de decision-API ondersteunen.

Let ook op het verschil tussen de vereisten van de samples en die van de bibliotheek. Voor de getoonde Azure-samples noemt de repository de .NET 11 SDK. De NuGet-metadata van `Microsoft.Extensions.AI.Abstractions` 11.1.0 vermeldt onder meer .NET 8.0, .NET Standard 2.0 en .NET Framework 4.6.2 als targets. De SDK-vereiste voor die samples is dus niet hetzelfde als een algemene .NET 11-vereiste voor de abstractiebibliotheek. [De repository beschrijft de samplevereisten](https://github.com/luisquintanilla/dotnet-decision-samples); de [NuGet-pagina](https://packages.nuget.org/packages/Microsoft.Extensions.AI.Abstractions/) vermeldt de frameworks.

De voorbeeldrepository bevat naast ticketclassificatie ook voorbeelden voor routing, evaluatie en het gebruik van een decision als tool. Dat biedt ontwikkelaars aanknopingspunten om de API te verkennen. Het beschikbare materiaal geeft echter geen eigen metingen van snelheid, kosten of nauwkeurigheid, en biedt geen basis om conclusies te trekken over marktadoptie of productierijpheid.

## Een experimentele bouwsteen, geen beslisbeleid

IDecisionClient introduceert een herkenbare .NET-laag voor een specifieke AI-taak: een model laten kiezen uit vooraf bepaalde antwoorden. Getypeerde definities en providerabstracties kunnen de integratie overzichtelijker maken, terwijl voorbeelden met lokale modellen ook een route bieden om zonder Azure-account te experimenteren.

De API-status blijft daarbij belangrijk. Omdat IDecisionClient experimenteel is, kan de vorm veranderen. En ongeacht de gekozen provider blijft de applicatie verantwoordelijk voor het valideren en afhandelen van modeluitkomsten — inclusief onzekerheid en weigeringen. Voor teams die de aanpak willen onderzoeken, is de voorbeeldrepository een startpunt; voor productiegebruik is daarnaast eigen evaluatie op representatieve gegevens nodig.