# IDecisionClient: AI voor beslissingen met vaste antwoorden

**Ik kwam een [interessant blogartikel van Microsoft](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) tegen over IDecisionClient, een nieuwe API voor AI-beslissingen in .NET. Denk aan een supportticket dat naar de juiste afdeling moet: je weet welke afdelingen er zijn, alleen schrijft iedere klant zijn probleem weer anders op. Juist die combinatie maakt deze API voor mij interessant: vrije invoer beoordelen en het antwoord terugkrijgen in een vorm waarmee je applicatie direct verder kan.**

Een decision model beantwoordt vragen waarvan je de mogelijke antwoorden vooraf vastlegt. Bijvoorbeeld: hoort dit ticket bij facturatie, techniek of accountbeheer? Je krijgt een kansverdeling over die opties terug. Ook ja-neevragen en een geordende schaal, zoals urgentie, worden ondersteund.

## Van ticket naar getypeerd antwoord

De samenwerking bestaat op hoofdlijnen uit vier onderdelen: je applicatie, de .NET-client, een providerimplementatie en het decision model.

In je applicatie beschrijf je de vragen en antwoordmogelijkheden. Met [`DecisionDefinition<T>`](https://source.dot.net/Microsoft.Extensions.AI/Decisions/DecisionDefinition%7BTResult%7D.cs.html) kun je daarvoor een C#-record gebruiken. Via [`IDecisionClient.GetDecisionAsync`](https://source.dot.net/Microsoft.Extensions.AI/Decisions/DecisionClientTypedExtensions.cs.html) stuur je de vragen samen met bijvoorbeeld de tickettekst naar de providerimplementatie. Die koppelt de gedeelde interface aan de betreffende modeldienst. Het model beoordeelt de invoer; via de client komen de antwoorden terug als een getypeerd resultaat, met de bijbehorende kansen.

Daarmee krijgt de applicatie concrete gegevens om verder te werken. Een categorie kan de routering bepalen; een urgentiescore kan helpen bij het ordenen van de werkvoorraad. Jij bepaalt welke uitkomsten automatisch worden verwerkt en wanneer een medewerker meekijkt. Die afhandeling toets je op tickets uit je eigen praktijk.

De [voorbeeldrepository](https://github.com/luisquintanilla/dotnet-decision-samples) laat precies zo'n ticketvoorbeeld zien: categorie, kans op een terugbetalingsverzoek en urgentie worden in één request opgevraagd. Wat ik daar aantrekkelijk aan vind, is dat de vragen aansluiten bij keuzes die een applicatie toch al moet maken.

## Een kleine verkenning

De samples bieden zowel Azure-voorbeelden als een lokale route met een open decision model via Ollama. Je kunt dus een manier van uitproberen kiezen die bij je omgeving past. Controleer bij de gekozen provider welke invoer wordt ondersteund en hoe je een geweigerde vraag afhandelt.

De API is experimenteel en kan nog veranderen. Voor een eerste kennismaking zou ik één herkenbare classificatietaak kiezen en kijken wat de antwoorden op eigen voorbeelden opleveren. De [introductie op het Microsoft .NET Blog](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) en de samples geven daarvoor een concreet vertrekpunt.
