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
    "content": "### Selected Story\nFor ASP.NET Core developers, the key distinction is when typed configuration rules run. Binding configuration to a typed options class and registering validation rules defines what is checked; `.ValidateOnStart()` runs those registered checks during application startup rather than waiting until an options instance is created or accessed. The reader should come away understanding that `ValidateOnStart()` changes the timing of validation, not the rules themselves.\n\n### Story Progression\n- **Context:** ASP.NET Core options can bind configuration to a typed class, with registered rules such as DataAnnotations defining what values are valid. Without startup validation, checks ordinarily run when an options instance is created or accessed.\n- **Development:** `.ValidateOnStart()` moves the registered options validation check to application startup. A retry-settings example can show the pattern and make the timing concrete.\n- **Endpoint:** The central point is the separation between defining the validation rules and choosing when they run: `ValidateOnStart()` brings those checks forward to application startup.\n\n### Supporting Material\n- Options can bind a configuration section to a typed class registered with dependency injection. DataAnnotations rules are enabled with `.ValidateDataAnnotations()`. [“Options validation”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; S2: https://learn.microsoft.com/dotnet/core/extensions/options]\n- The documented pattern calls `.ValidateOnStart()` after binding and registering validation. It runs the registered validation at application startup; it does not create the rules. [“Run options validation when the app starts with ValidateOnStart”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; “ValidateOnStart”; S2: https://learn.microsoft.com/dotnet/core/extensions/options]\n- Illustrative ASP.NET Core adaptation for retry settings:\n```csharp\nbuilder.Services.AddOptions<RetryOptions>()\n    .Bind(builder.Configuration.GetSection(\"Retry\"))\n    .ValidateDataAnnotations()\n    .ValidateOnStart();\n\npublic class RetryOptions\n{\n    [System.ComponentModel.DataAnnotations.Range(0, 10)]\n    public int MaxRetries { get; set; }\n}\n```\n  The rule requires `MaxRetries` to be between 0 and 10 inclusive, so `Retry:MaxRetries` set to `20` violates it. The example was not executed; the sources describe invalid options as causing validation failure and identify `OptionsValidationException`. [“Options validation”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; S2: https://learn.microsoft.com/dotnet/core/extensions/options]\n\n### Critical Constraints\n- Do not suggest that `ValidateOnStart()` creates validation rules or validates every possible application failure; describe its scope as running registered options validation at startup.\n- Do not present the retry example or its `20` failure as an observed execution."
  },
  "composition": {
    "format": "Article"
  }
}

## Original article
# Ongeldige options liever bij de start ontdekken

**Met `ValidateOnStart()` kun je geregistreerde options-validatie al tijdens het opstarten van een ASP.NET Core-app uitvoeren. Dat verandert niet welke waarden geldig zijn, maar wel wanneer je ontdekt dat configuratie daar niet aan voldoet.**

In .NET kun je een configuratiesectie binden aan een getypeerde options-class en die via dependency injection gebruiken. Validatieregels, bijvoorbeeld met DataAnnotations, beschrijven vervolgens welke waarden toegestaan zijn. Zonder expliciete startup-validatie worden die regels normaal gecontroleerd wanneer een options-instantie wordt aangemaakt of opgevraagd. Dat kan betekenen dat een configuratieprobleem pas aan het licht komt zodra de betreffende options nodig zijn.

Met `.ValidateOnStart()` haal je de controle naar het moment waarop de app start. De opties-documentatie laat zien hoe je dat combineert met binden en DataAnnotations-validatie: [Options validation in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en de [algemene .NET-optionsdocumentatie](https://learn.microsoft.com/dotnet/core/extensions/options).

Neem instellingen voor retries. Als `MaxRetries` tussen 0 en 10 moet liggen, kun je dat zo vastleggen:

```csharp
builder.Services.AddOptions<RetryOptions>()
    .Bind(builder.Configuration.GetSection("Retry"))
    .ValidateDataAnnotations()
    .ValidateOnStart();

public class RetryOptions
{
    [System.ComponentModel.DataAnnotations.Range(0, 10)]
    public int MaxRetries { get; set; }
}
```

De attributeregel bepaalt de geldige range, inclusief 0 en 10. Staat `Retry:MaxRetries` bijvoorbeeld op `20`, dan voldoet die waarde niet aan de regel. Met `.ValidateOnStart()` wordt de geregistreerde options-validatie bij het opstarten uitgevoerd; een ongeldige options-configuratie leidt tot een validatiefout, waarvoor .NET `OptionsValidationException` beschrijft.

De nuttige scheiding is dus: eerst bepaal je met binding en validatieregels wat voor jouw options geldig is, daarna kies je wanneer die controles plaatsvinden. `.ValidateOnStart()` voegt geen regels toe en controleert ook niet op alle mogelijke problemen in je applicatie. Het zorgt ervoor dat de options-validatie die je al hebt geregistreerd vroeg wordt uitgevoerd.

Bij configuratie waarvan de app afhankelijk is, is dat een kleine, concrete keuze: zet `.ValidateOnStart()` erbij als je die geregistreerde controles liever tijdens startup laat lopen. Kijk voor de volledige options-validatiepatronen in de documentatie en pas ze toe op de configuratie die jouw app gebruikt.