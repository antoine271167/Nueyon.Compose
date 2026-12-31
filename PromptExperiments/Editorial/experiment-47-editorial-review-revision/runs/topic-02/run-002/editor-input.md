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
    "content": "### Selected Story\nAspire 17’s `aspire describe --format mermaid` exports a running AppHost’s resource graph as Mermaid text. That gives developers a documented way to share a compact view of the graph in a pull request: the exported text can be placed in a GitHub `mermaid` code fence. The central point is the handoff from a running AppHost’s graph to an embeddable diagram, not a claim about the effect on review.\n\n### Story Progression\n- **Context:** Aspire can retrieve resource information from a running AppHost, including its resource graph and references.\n- **Development:** The `aspire describe` command can export that graph as Mermaid text; in a GitHub pull request, the text can be wrapped in a fenced code block labeled `mermaid` to render as a diagram.\n- **Endpoint:** The export offers a compact, shareable representation of the AppHost resource graph for a PR, without establishing any particular review outcome.\n\n### Supporting Material\n- Export example: `aspire describe --format Mermaid > resources.mmd`. `aspire describe` retrieves resource information from a running AppHost; Mermaid output is diagram text without Markdown code fences. [Aspire CLI reference, “Description,” “Options,” and “Export a resource graph as Mermaid diagram source”: https://aspire.dev/reference/cli/commands/aspire-describe/]\n- GitHub renders Mermaid in pull requests and other supported locations. To render the exported text in a GitHub description, enclose it in a fenced code block labeled `mermaid`; the Aspire command does not add that wrapper. [GitHub Docs, “Creating diagrams”: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams; Aspire CLI reference: https://aspire.dev/reference/cli/commands/aspire-describe/]\n- The Aspire announcement gives a pull-request description as one possible use for the export. [Aspire Blog, “Keep your agent current, without the repo clutter”: https://devblogs.microsoft.com/aspire/whats-new-aspire-17/]\n\n### Critical Constraints\n- Treat the PR workflow as an illustrative use, not evidence of a tested workflow or improved review process; do not claim time savings or other benefits.\n- Describe the export as a per-invocation snapshot of AppHost resource references, not a complete view of runtime calls or the application’s full architecture."
  },
  "composition": {
    "format": "Article"
  }
}

## Original article
# Zet de Aspire-resourcegraph in je pull request

**Met Aspire 17 kun je de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst. Plak die in een GitHub-pull-request en GitHub rendert er een diagram van: een compacte manier om de resources en hun relaties mee te geven aan een bespreking van je AppHost.**

De Aspire CLI kan informatie ophalen uit een draaiende AppHost, waaronder de resourcegraph en references tussen resources. Met `aspire describe` exporteer je die informatie als Mermaid-brontekst. De [CLI-referentie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de optie `--format Mermaid` en dit exportvoorbeeld:

```bash
aspire describe --format Mermaid > resources.mmd
```

Het resultaat is diagramtekst, geen kant-en-klaar Markdown-blok. Dat onderscheid is handig om te weten als je de export wilt delen: het commando zet zelf geen code fences om de tekst heen.

## Van export naar diagram in GitHub

GitHub kan Mermaid-diagrammen renderen in pull requests en andere ondersteunde plekken. Zet de inhoud van `resources.mmd` in een codeblok met het label `mermaid`, bijvoorbeeld in de PR-beschrijving:

````markdown
```mermaid
[inhoud van resources.mmd]
```
````

Vervang de tekst tussen de fences door de daadwerkelijke export. GitHub herkent het Mermaid-codeblok en toont de diagramweergave. De stappen zijn daarmee eenvoudig: haal de graph op bij de draaiende AppHost, exporteer die als Mermaid en voeg de tekst toe aan je PR. De [Aspire-aankondiging](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) noemt een PR-beschrijving ook als mogelijke plek om de export te delen.

Dat past bijvoorbeeld bij een PR waarin de inrichting van de AppHost onderwerp van gesprek is. In plaats van alleen over resources en references te schrijven, kun je er een visuele weergave van de graph bij zetten. Zie het als een compacte momentopname die je kunt delen, niet als een volledige kaart van de applicatie: de export beschrijft de resource references van de AppHost en laat niet alle runtime-aanroepen of de complete architectuur zien.

Als je bij een volgende PR de AppHost-resourcegraph wilt meegeven, probeer dan `aspire describe --format Mermaid` en plaats de uitvoer in een `mermaid`-codeblok. Zo zie je meteen hoe die export in jouw PR-context uitpakt.