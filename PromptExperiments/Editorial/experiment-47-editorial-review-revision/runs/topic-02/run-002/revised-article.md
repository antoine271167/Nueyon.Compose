# Zet de Aspire-resourcegraph in je pull request

**Met Aspire 17 kun je de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst. Plak die in een GitHub-pull-request en GitHub rendert er een diagram van: een compacte manier om de resources en hun relaties mee te geven aan een bespreking van je AppHost.**

De Aspire CLI kan informatie ophalen uit een draaiende AppHost, waaronder de resourcegraph en references tussen resources. Met `aspire describe` exporteer je die informatie als Mermaid-brontekst. De [CLI-referentie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de optie `--format Mermaid` en geeft dit voorbeeld:

```bash
aspire describe --format Mermaid > resources.mmd
```

De uitvoer is diagramtekst, geen kant-en-klaar Markdown-blok. Het commando zet zelf dus geen code fences om de tekst heen.

## Van export naar diagram in GitHub

GitHub rendert Mermaid-diagrammen in pull requests en op andere ondersteunde plekken. Zet de inhoud van `resources.mmd` in een codeblok met het label `mermaid`, bijvoorbeeld in de PR-beschrijving. Zie ook de [GitHub-documentatie over diagrammen](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams).

````markdown
```mermaid
[inhoud van resources.mmd]
```
````

Vervang de tekst tussen de fences door de daadwerkelijke export. GitHub herkent het Mermaid-codeblok en toont het diagram. De [Aspire-aankondiging](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) noemt een PR-beschrijving ook als mogelijke plek om de export te delen.

Dat past bijvoorbeeld bij een PR waarin de inrichting van de AppHost onderwerp van gesprek is. Je kunt er dan een visuele weergave van de resourcegraph bij zetten. De export is een momentopname van de resourceverwijzingen die de draaiende AppHost op dat moment rapporteert. Het is geen overzicht van alle runtime-aanroepen of de volledige architectuur van je applicatie.

Bij een volgende PR over je AppHost kun je `aspire describe --format Mermaid` proberen en de uitvoer in een `mermaid`-codeblok plaatsen. Zo deel je de resourcegraph als diagram in de PR-beschrijving.