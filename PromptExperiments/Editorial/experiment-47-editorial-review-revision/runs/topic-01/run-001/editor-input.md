## Editorial profile
# Editorial profile: Dutch technology-discovery articles

For .NET, C# and Azure developers and DevOps engineers, with or without AI experience. Aim at a broadly medior comprehension level without explicitly labeling readers. Respect their existing expertise.

- Share an interesting discovery as a colleague: what can I use this for, why is it worth my time, what can I try? Quick wins are valuable; evidenced future relevance can also justify attention.
- Use an accessible benefit-driven title, bold opening and a blank line after it. Make the practical payoff clear immediately. Develop the article naturally through the relevant mechanism and familiar work example. Keep the article substantial enough to be useful and roughly two to three minutes to read.
- Personal, natural Dutch from a developer's perspective, occasionally light or humorous where appropriate. Source-informed personal opinion is welcome; never fabricate hands-on experience. Familiar English technical terms are often clearer than awkward literal translations. Prefer ordinary wording to artificial abstractions, nominalizations and forced metaphors.
- Make the example specific and grounded in available evidence; explain interacting components at a useful level. Include meaningful code when supported; avoid unnecessary implementation detail and unexplained placeholders. Do not recover missing evidence from outside the Narrative.
- Make each paragraph earn its place. Do not restate obvious truths, add defensive caveats to correctly scoped claims, repeat formulaic contrasts, force a cliffhanger, or use an em dash in article prose. Preserve material limitations, uncertainty, prerequisites and risk. Keep the second half and ending as conversational and informative as the opening.
- Link original available sources directly near the relevant claims, API or examples. Never fabricate URLs; avoid redundant source announcements or a disconnected end-only list.
- End where the discovery naturally leads, with a specific idea for trying it or reading further if useful. No generic summary or artificial contrast.
- Preserve factual integrity: no unsupported claims of performance, productivity, accuracy or reliability; distinguish editorial judgment from fact and illustrative examples from observations.

## Historical calibration
# Historical editorial calibration (frozen before calls)
Examples selected from the E46 historical-evidence snapshot, not E46 target-article feedback. Historical topics overlap with the target topics; this is not an unseen-topic test.

| Historical source | Original excerpt or preference | Participant correction/preference | Editorial principle |
|---|---|---|---|
| E35 interview E01–02 | Technology showcases | "wat het is en waarom ik die technologie zou moeten toepasasen"; "Quick wins bij minimale effort" | Explain practical value like a colleague, with enough technical substance, not documentation-level detail. |
| E42 topic 01 | "afgebakende vraag"; "antwoordruimte" | "gesloten vraag"; "mogelijke antwoorden" | Use natural Dutch developer terminology; preserve actual technical distinctions. |
| E43 topic 02 | "een stap is ... bescheiden" | "een stap is klein" | Prefer everyday language over unnatural abstractions. |
| E44 topic 04 | "een uitbreiding die je toch al wilde groeperen" | "extension" | Familiar English is fine in technical Dutch. |
| E44 topic 04 | "Het voorbeeld laat de syntaxis zien, niet een complete oplossing voor alle stringgevallen." | "weer een voorbeeld van een open deur, iedere ontwikkelaar snapt dit." | Omit self-evident limits when affirmative statements are already correctly scoped. Keep material prerequisites. |
| E43 topic 02 | "Dat is een mogelijkheid om informatie mee te geven, geen belofte dat de review daardoor sneller of beter wordt." | "Onnodig voorbehoud" | Avoid denying an unclaimed result. |
| E44 topic 04 | "Niet omdat je bestaande aanpak ineens anders moet, maar omdat je nu nog een vorm hebt om je extensions uit te drukken." | "Die laatste regel ruineert het artikel, zo overduidelijk AI." | Finish naturally; avoid formulaic contrast when it gives no useful information. |
| E44 topic 03 | "zonder eerst de projectadministratie uit te nodigen" | "gekke tekst, wie nodigt er nou een projectadministratie uit." | Avoid forced metaphors. |
| E44 topic 03 | "concrete ingang"; "een bescheiden ontdekking" | "handige manier"; "kleine feature" | Prefer concrete, ordinary expressions especially at the end. |
| E44 topic 03 | Article 2 as a whole | "de schrijfstijl levendiger en menselijker is"; "het artikel in het begin veter is dan aan het eind" | Preserve lively voice, keep quality through the conclusion; edit weak passages rather than flattening the article. |
| E36 approved topic 03 reference | "Een JSON-bestand leesbaar maken, een export even controleren of een eenmalige tool schrijven: het zijn bekende klusjes" | Approved reference article | Familiar situations and concrete useful examples establish relevance; use source-supported detail. |
| E36 approved topic 02 reference | "Start je AppHost en voer dit commando uit" followed by command and source link | Approved reference article | Keep meaningful prerequisites and concrete commands; source links next to explanation. |
| E43 general and E44 general | Missing or end-only references | "Ik zou bij alle artikelen wat meer bronverwijzingen willen zien ... dicht bij het onderwerp in de tekst." | Cite relevant available sources near claims, not just a list. |
| E43 topic 04 | Bold introduction | "na de inleiding een regel witruimte" | Preserve bold introduction and following blank line. |

## Frozen Compose input JSON
{
  "narrative": {
    "content": "### Selected Story\n`IDecisionClient` is a shared .NET abstraction for asking a provider’s model bounded questions with predefined answers. Its typed definitions and responses help explain the distinction: it is for structured decisions such as binary, multiple-choice, or ordered-scale questions, while open-ended writing, summarization, and explanation generation belong to chat models. The reader should come away understanding this boundary—not mistaking the interface for a model or a general-purpose chatbot.\n\n### Story Progression\n- **Context:** Introduce `IDecisionClient` as a .NET interface for calling a provider’s model, rather than a model or autonomous decision-maker.\n- **Development:** Show how typed question definitions and responses represent bounded questions with predefined answer spaces; a published support-ticket example makes this concrete.\n- **Endpoint:** Clarify the intended division of use: structured, predefined-answer decisions versus open-ended tasks handled by chat models. The API is experimental, so its shape may change.\n\n### Supporting Material\n- `GetDecisionAsync` accepts questions and input and returns answers. Microsoft describes `IDecisionClient` as a shared abstraction for calling a provider’s model. [S1, “Introducing IDecisionClient”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S2, “abstractions”: https://github.com/dotnet/extensions/releases/tag/v11.1.0]\n- Supported question forms include binary, multiple-choice, and ordered-scale. Microsoft describes probabilities for possible answers; an ordered scale can be used to calculate an expected score. [S1, “What is a decision model?”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S3, README: https://github.com/luisquintanilla/dotnet-decision-samples]\n- `DecisionDefinition<T>` and `DecisionResponse<T>` let a developer define questions from a C# record and receive a populated result. [S2, “typed decisions”: https://github.com/dotnet/extensions/releases/tag/v11.1.0; S3, README: https://github.com/luisquintanilla/dotnet-decision-samples]\n- The published `01-decide.cs` sample requests a support-ticket category, the probability that the customer requests a refund, and an urgency score in one request. [S3, sample table: https://github.com/luisquintanilla/dotnet-decision-samples]\n- Microsoft directs open-ended writing, document summarization, and explanation generation to a chat model rather than a decision model; an application may combine the two. [S1, “When to use a decision model”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/]\n- The API is experimental (`MEAI001`), and Microsoft says its shape may change. [S1: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S2, “Experimental API Changes”: https://github.com/dotnet/extensions/releases/tag/v11.1.0]\n\n### Critical Constraints\n- Do not present returned probabilities as calibrated or as evidence of application-specific accuracy; the support-ticket example is a published sample, not a validation result.\n- Do not imply identical capabilities or results across providers.\n- Do not describe the experimental API as a stable contract."
  },
  "composition": {
    "format": "Article"
  }
}

## Original article
# Niet elke AI-vraag is een chat: maak kennis met `IDecisionClient`

**Wil je een model laten kiezen uit vaste opties, inschatten hoe waarschijnlijk iets is of een score op een schaal bepalen? `IDecisionClient` biedt .NET-applicaties een gedeelde interface voor dat soort afgebakende beslissingen. Het is geen model en ook geen algemene chatbot, maar een manier om een provider-model gerichte vragen te stellen en gestructureerde antwoorden terug te krijgen.**

Dat onderscheid is handig als je AI toevoegt aan een bestaande workflow. Een supportticket verwerken kan bijvoorbeeld meer vragen oproepen dan alleen “wat staat hier?”. In het gepubliceerde [C#-voorbeeld `01-decide.cs`](https://github.com/luisquintanilla/dotnet-decision-samples) vraagt één request om de categorie van een ticket, de kans dat de klant om terugbetaling vraagt en een urgentiescore. Dat zijn beslissingen met een vooraf bepaalde antwoordruimte, geen verzoeken om een vrij geschreven analyse.

## Van C#-definitie naar getypeerd antwoord

De API heeft vraagvormen voor onder meer ja/nee-antwoorden, meerkeuze en geordende schalen. Met `DecisionDefinition<T>` kun je vragen definiëren aan de hand van een C#-record. `GetDecisionAsync` accepteert de vragen en invoer en levert antwoorden terug; `DecisionResponse<T>` geeft die uitkomst een bijbehorend type. Zo kun je de gewenste structuur beschrijven in je .NET-code, in plaats van een vrij tekstueel antwoord achteraf zelf te moeten ontleden. De [beschrijving van de typed decisions](https://github.com/dotnet/extensions/releases/tag/v11.1.0) en de [decision samples](https://github.com/luisquintanilla/dotnet-decision-samples) laten dat patroon zien.

Bij mogelijke antwoorden kan het model ook waarschijnlijkheden teruggeven. Voor een geordende schaal kun je die gebruiken om een verwachte score te berekenen, zoals beschreven in de [introductie van Microsoft](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/). Behandel zulke waarschijnlijkheden wel als modeluitvoer, niet als bewijs dat de uitkomst voor jouw toepassing gekalibreerd of nauwkeurig is. Het supportticketvoorbeeld laat zien hoe je de API kunt gebruiken, maar is geen validatie van de resultaten.

## De grens is juist de kracht

Voor open vragen blijft een chatmodel de aangewezen keuze. Microsoft noemt schrijven, documenten samenvatten en uitleg genereren als taken voor chat, niet voor een decision model. Een applicatie kan beide combineren: laat een beslissing-model een ticket classificeren of scoren, en gebruik een chatmodel wanneer er daarna een toelichting nodig is. De [uitleg over wanneer je een decision model gebruikt](https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/) maakt die rolverdeling duidelijk.

`IDecisionClient` is een gedeelde .NET-abstractie om een model van een provider aan te roepen; de interface zelf is dus geen zelfstandig beslissysteem. Bovendien is de API experimenteel onder `MEAI001` en kan de vorm nog veranderen, zoals vermeld in de [release notes](https://github.com/dotnet/extensions/releases/tag/v11.1.0). Zie het daarom als een interessante bouwsteen om afgebakende modelvragen te verkennen, niet als een stabiel contract. Bekijk het voorbeeld eens als je in je eigen .NET-workflow vaste keuzes of scores nodig hebt, en houd bij gebruik rekening met het experimentele karakter.