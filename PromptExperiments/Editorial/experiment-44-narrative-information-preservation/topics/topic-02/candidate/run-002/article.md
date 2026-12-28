# Van draaiende AppHost naar diagram in je pull request

**Wil je in een pull request laten zien hoe de resources van een Aspire-app met elkaar samenhangen? Met Aspire 17 kun je de resource graph van een draaiende AppHost exporteren als Mermaid-tekst en die door GitHub laten weergeven als diagram. Geen screenshots maken of schema overtekenen: de CLI levert de tekst, jij plakt die op de juiste plek.**

Een Aspire-app heeft een resource graph die hoort bij de AppHost. Die graph beschrijft resources en hun onderlinge verwijzingen. Dat is nuttige context wanneer je een wijziging bespreekt: je kunt de structuur delen zonder alleen op een lap configuratie of een mondelinge uitleg te leunen.

Wel een belangrijk onderscheid: dit diagram is gebaseerd op resourceverwijzingen. Het is geen kaart van het netwerkverkeer dat op dat moment echt door je app loopt. Zie het dus als een weergave van de resource graph, niet als runtime tracing.

## Exporteren en delen

De CLI-opdracht is kort:

```bash
aspire describe --format mermaid
```

De bijbehorende AppHost moet draaien; anders kan de CLI de graph niet ophalen. Wil je de uitvoer bewaren in een bestand, dan kan dat bijvoorbeeld zo:

```bash
aspire describe --format mermaid > resources.mmd
```

Aspire geeft Mermaid-tekst terug, maar zet daar niet zelf een Markdown-codeblok omheen. Voor weergave in een GitHub-pull-requestbeschrijving plaats je de uitvoer in een fenced code block met het label `mermaid`:

````markdown
```mermaid
[vervang dit door de uitvoer van aspire describe]
```
````

Zonder dat label heeft GitHub niet de aanwijzing nodig om de tekst als diagram te renderen. Met de juiste opmaak wordt de Mermaid-uitvoer in de pull request als diagram weergegeven. De [Aspire 17-aankondiging](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) noemt pull requests ook expliciet als mogelijke plek om de export te delen; de [CLI-documentatie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de opdracht en de [GitHub-documentatie](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) de Mermaid-opmaak.

Voor .NET-teams is dit vooral een handige optie om te kennen wanneer je toch al een AppHost draait en de resource graph relevant is voor een wijziging. Probeer de export eens bij een pull request waar die structuur context geeft. Geen garantie op betere reviews — wel een concreet diagram om samen naar te kijken.