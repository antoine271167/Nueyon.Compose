# IDecisionClient: AI voor beslissingen met vaste antwoorden

Een supportticket moet naar de juiste categorie, een verzoek moet worden gerouteerd of een medewerker wil weten of een klant waarschijnlijk om terugbetaling vraagt. Dit zijn geen vragen waarbij de applicatie een essay nodig heeft. Ze vragen om een keuze uit een vooraf bepaalde set. Voor precies dat soort werk introduceert Microsoft **IDecisionClient**, een experimentele API voor decision models in .NET.

Een decision model beoordeelt invoer aan de hand van gesloten vragen. Dat kan een ja-neevraag zijn, een keuze uit opties of een score op een geordende schaal. Het model geeft kansen voor de mogelijke antwoorden terug. Dat maakt het resultaat bruikbaar als input voor applicatielogica, zonder dat een ontwikkelaar zelf vrije tekst hoeft te ontleden. [Microsoft .NET Blog](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/)

## Een modelaanroep, maar met getypeerde vragen

IDecisionClient is geen model op zichzelf. Het is een gedeelde programmeerlaag in `Microsoft.Extensions.AI.Abstractions` waarmee een applicatie een provider kan aanspreken. De centrale methode, `GetDecisionAsync`, ontvangt vragen en invoer en levert antwoorden terug. Microsoft.Extensions.AI voegt daarbij onder meer `DecisionDefinition<T>` en `DecisionResponse<T>` toe: zo kan een ontwikkelaar vragen beschrijven vanuit een C#-record en een getypeerd resultaat ontvangen. De release bevat ook middleware, dependency injection en een OpenAI-adapter. [Release notes van dotnet/extensions 11.1.0](https://github.com/dotnet/extensions/releases/tag/v11.1.0)

Een voorbeeld uit Microsofts sample-repository gebruikt supporttickets. Het stelt vragen over de categorie, de kans op een terugbetalingsverzoek en de urgentie. Dat laat zien hoe meerdere vaste beslissingen in één request passen; het is geen bewijs van algemene nauwkeurigheid. [Voorbeeldrepository](https://github.com/luisquintanilla/dotnet-decision-samples)

Voor een ticketstroom kan de applicatie zulke uitkomsten gebruiken om een ticket automatisch te routeren of juist aan een medewerker door te geven. De applicatie bepaalt zelf waar die grens ligt. Een geretourneerde kans is daarbij niet automatisch hetzelfde als een gevalideerde voorspelling: de bronnen geven geen garantie dat een bepaald percentage op de eigen bedrijfsdata overeenkomt met de werkelijke juistheid.

## Niet elke beslissing heeft AI nodig

IDecisionClient is vooral interessant wanneer de invoer rommelig of talig is, maar het gewenste resultaat toch begrensd kan worden. Denk aan het indelen van berichten of het kiezen van een route uit een vaste lijst. Is de beslissing al betrouwbaar te maken met een regel, lookup of patroon? Dan adviseert Microsoft gewone code te blijven gebruiken. Een AI-API is geen reden om voorspelbare logica ingewikkelder te maken.

De grens met een chatmodel is eveneens nuttig om scherp te houden. Een decision model is bedoeld voor keuzes met vooraf bepaalde antwoorden, niet voor vrij schrijven, samenvatten of toelichten. Zulke taken horen bij een chatmodel, al kan een applicatie beide combineren. [Microsofts uitleg over wanneer je een decision model gebruikt](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/)

De gedeelde API maakt providers niet onderling identiek. Modellen kunnen verschillen in mogelijkheden en antwoordkwaliteit; sommige ondersteunen bijvoorbeeld geen afbeeldingen of audio, beperken het aantal opties of weigeren een vraag te beantwoorden. De applicatie moet zulke gevallen afhandelen. Wisselen van provider garandeert dus geen gelijke antwoorden of functionaliteit.

## Experimenteren kan ook lokaal

Microsoft beschrijft zowel gehoste als lokale providers. De gekoppelde samples bevatten onder meer een open decision model via Ollama, naast Azure-voorbeelden. Voor een eerste verkenning is een Azure-account dus niet per se nodig. Dat betekent niet dat elk willekeurig chatmodel deze API ondersteunt.

Let ook op de experimentele status. Microsoft introduceerde IDecisionClient op 15 december 2026; de release notes van versie 11.1.0 markeren de API als experimenteel met diagnosecode `MEAI001`. De vorm kan veranderen. De getoonde Azure-samples vereisen de .NET 11 SDK, maar dat is niet hetzelfde als een algemene .NET 11-vereiste voor de abstractiebibliotheek: de NuGet-metadata noemt ook targets zoals .NET 8. [NuGet-pakketmetadata](https://packages.nuget.org/packages/Microsoft.Extensions.AI.Abstractions/)

Voor .NET- en Azure-teams is IDecisionClient daarom vooral een interessante nieuwe bouwsteen om te verkennen bij classificatie- en routeringstaken. Begin met een taak waarbij de mogelijke antwoorden helder zijn, en behandel modeluitkomsten als invoer voor applicatiebeleid—niet als bewezen waarheid.