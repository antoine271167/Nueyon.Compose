# Een Aspire-resourcegraph in je pull request? Dat kan gewoon met Mermaid

**Een pull request legt uit wat er verandert. Bij een AppHost met meerdere resources kan een diagram daar nét wat meer context aan geven. Aspire 17 kan de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst — klaar om in een PR-beschrijving te zetten.**

Aspire heeft hiervoor het commando `aspire describe`. Dat haalt informatie op over de resources van een draaiende AppHost. Met de Mermaid-optie krijg je niet alleen een beschrijving, maar ook diagrambroncode die je kunt delen. Handig als je bij een wijziging wilt laten zien hoe de resources in de AppHost zich tot elkaar verhouden.

De export maak je bijvoorbeeld zo:

```sh
aspire describe --format Mermaid > resources.mmd
```

De uitvoer begint met `flowchart LR`: Mermaid-syntaxis die de diagramstructuur beschrijft. Het bestand bevat de ruwe Mermaid-tekst, dus nog geen Markdown-codeblok. De formaatnaam is niet hoofdlettergevoelig. De [Aspire CLI-documentatie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de opties en toont een exportvoorbeeld.

## Van export naar PR-diagram

Wil je de diagramtekst in een pull-requestbeschrijving zetten, plak die dan tussen een code fence met het label `mermaid`. Bijvoorbeeld:

````markdown
```mermaid
flowchart LR
... de rest van de Mermaid-uitvoer ...
```
````

GitHub kan zo’n Mermaid-codeblok als diagram weergeven. De drie puntjes hierboven zijn alleen een aanduiding: vervang die door de daadwerkelijke uitvoer uit `resources.mmd`. De export zelf bevat de diagramtekst, niet de omringende fences. GitHub legt dit formaat uit bij [diagrammen maken in Markdown](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams).

Dat maakt het een klein, concreet hulpmiddel voor documentatie rond codewijzigingen. Stel dat een PR iets verandert aan resources in je AppHost: je kunt de export toevoegen zodat lezers een compacte visuele weergave bij de uitleg hebben. Aspire noemt PR-beschrijvingen zelf als mogelijke toepassing van de Mermaid-export in de [aankondiging van Aspire 17](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/).

Wel belangrijk: de verbindingen in dit diagram komen voort uit resource-referenties in de AppHost-graph. Het is dus geen trace van alle calls die tijdens runtime daadwerkelijk plaatsvinden, en ook geen volledige architectuurkaart van je systeem. Zie het als een deelbare weergave van de resourcegraph die Aspire kent.

Voor .NET- en Azure-teams die hun AppHost-context graag direct naast een wijziging laten zien, is dit een prettige optie om te kennen. Geen speciaal diagramprogramma nodig: exporteren, plakken, en de PR krijgt er een compact stukje context bij.
