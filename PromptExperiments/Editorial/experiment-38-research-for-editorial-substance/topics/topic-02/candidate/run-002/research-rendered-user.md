Research the selected Idea against this source.

SOURCE
--- BEGIN SOURCE: source-bundle.md ---

# Aspire en Mermaid — bronnenmateriaal

## Ontwikkeling en componenten

F01. De aankondiging van Aspire 17 verscheen op 17 november 2026 op het Aspire Blog, geschreven door Maddy Montaquila. De post beschrijft dat `aspire describe --format mermaid` de resourcegraaf van een draaiende applicatie als Mermaid kan afdrukken. De auteur noemt gebruik in een pull-requestbeschrijving, presentatie en als compact overzicht voor een coding agent. Ook het dashboard kan de graaf exporteren. [S1: Keep your agent current, without the repo clutter]

F02. Aspire beschrijft zichzelf als een manier om services, databases, containers en afhankelijkheden samen in code te definiëren. Een AppHost is het project waarmee een Aspire-app wordt samengesteld. Het commando `aspire describe` werkt met een draaiende AppHost en haalt de bijbehorende resourcegegevens op. [S2: Description en samenvatting Aspire]

F03. Mermaid zet tekstuele diagramdefinities om in diagrammen. Een flowchart beschrijft knooppunten en verbindingen met tekst. Een Mermaid-renderer maakt daar een visuele weergave van. Daardoor kan de geëxporteerde tekst als bron voor een diagram worden gebruikt. [S3: Quickstart]

## Van draaiende app naar diagram

F04. De CLI-reference geeft dit exportvoorbeeld: `aspire describe --format Mermaid > resources.mmd`. Standaard presenteert `aspire describe` een tabel; het formaat Mermaid levert diagramtekst. De formaatnamen zijn hoofdletterongevoelig. De uitvoer is een `flowchart LR` zonder omringende Markdown-codeblokken. [S2: Options; Export a resource graph as Mermaid diagram source]

F05. Bij de Mermaid-export gebruikt Aspire vaste node-identifiers, escaped labels voor resources en gerichte verbindingen op basis van resourceverwijzingen. Het betreft de resourcegraaf van de AppHost. Deze verbindingen zijn geen uit netwerkverkeer afgeleide trace van alle werkelijke runtime-aanroepen. [S2: Options, Mermaid-output; afbakening ten opzichte van de beschreven resourceverwijzingen]

F06. Het commando zoekt draaiende AppHosts. `--apphost` kan het pad naar een specifieke AppHost aanwijzen. Er moet een passende AppHost draaien om de beschreven resourcegraaf op te halen. `--include-hidden` kan verborgen resources meenemen. Verwijzingen naar resources buiten de gekozen selectie worden weggelaten. [S2: Description; Options]

F07. De Mermaid-export is een momentopname per aanroep. Het formaat ondersteunt `--follow` niet. Parameters, endpoints, configuratiewaarden en resourcestatus komen niet in de Mermaid-graaf. Voortgangs- en informatiemeldingen gaan naar stderr, zodat het omleiden van stdout alleen de diagrambron opslaat. Het bestand is geen automatisch bijgewerkt document. [S2: Options]

## Delen en een herkenbare toepassing

F08. GitHub rendert Mermaid-diagrammen in onder andere pull requests, issues, discussies, wiki's en Markdown-bestanden. Daarvoor plaats je de Mermaid-definitie in een fenced code block met taalidentifier `mermaid`. Omdat Aspire de definitie zonder omringend codeblok exporteert, voeg je die Markdown-omsluiting toe wanneer je de tekst in een GitHub-beschrijving plakt. [S4: Creating Mermaid diagrams; S2: Mermaid-output]

F09. Een herkenbaar, hypothetisch ontwikkelscenario is een pull request waarin de resources of referenties in een Aspire-app veranderen. Een ontwikkelaar kan de AppHost starten, de graaf exporteren en het diagram bij de uitleg zetten. De AppHost levert het resourcemodel, de Aspire CLI exporteert dat model naar Mermaid-tekst en GitHub of een andere Mermaid-renderer toont het diagram. Dit is een illustratieve toepassing van de gedocumenteerde functies, geen door ons uitgevoerde test of gemeten besparing. [S1, S2, S3, S4]

F10. Een illustratieve app kan een frontend, een API, een database en een cache hebben, met referenties van frontend naar API en van API naar database en cache. De precieze resources en verbindingen van een echte export volgen uit de eigen AppHost. Een eventueel getekend voorbeeld is dus illustratief en geen werkelijk vastgelegde uitvoer. [Illustratief scenario, gebaseerd op F02/F05]

F11. Met dezelfde gedocumenteerde export kun je een overzicht bij een onboardinggesprek of een pull request maken. Hoe nuttig dat is hangt af van de vraag die het diagram moet beantwoorden. Deze bundel bevat geen eigen uitvoering, benchmark, tijdsbesparing of volledige architectuurcontrole. Het artikel kan uitleggen wat de export oplevert en hoe je die gebruikt zonder zulke resultaten te claimen. [S1: toepassingen; onderzoeksgrens]

## Bronnen

S1. Aspire Blog, Maddy Montaquila, 17 november 2026: https://devblogs.microsoft.com/aspire/whats-new-aspire-17/
S2. Aspire CLI-reference, aspire describe; publicatiedatum niet vastgesteld, geraadpleegd 16 december 2026: https://aspire.dev/reference/cli/commands/aspire-describe/
S3. Mermaid Quickstart; publicatiedatum niet vastgesteld, geraadpleegd 16 december 2026: https://mermaid.js.org/intro/
S4. GitHub Docs, Creating diagrams; publicatiedatum niet vastgesteld, geraadpleegd 16 december 2026: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams

--- END SOURCE: source-bundle.md ---



SELECTED IDEA
Title: Turn an Aspire resource graph into a diagram you can share
Description: Aspire 17’s `aspire describe --format mermaid` exports a running AppHost’s resource graph as Mermaid text. That creates a documented way to include a compact diagram in places such as a pull request; the source gives a PR example as an illustration, not a measured outcome.
Audience: Developers using Aspire and people reviewing or discussing Aspire applications.
Rationale: It connects a specific CLI capability to a clear sharing use case while staying within what the sources establish.
Evidence to verify: The Aspire blog describes Mermaid export and mentions pull requests, presentations, and coding agents as uses. The CLI reference documents the command and its Mermaid output. The PR workflow is illustrative; the sources report no test, time savings, or measured benefit.

EVIDENCE VERIFICATION
Verify every relevant claim against the source. Classify explicit support as FACT, meaning-preserving compression as INTERPRETATION, and precise missing support as UNKNOWN. Include relevant counterexamples and confounders, and retain essential evidence and uncertainty in the sections that reach Synthesis. Return only ResearchResult JSON.
