# Van draaiende Aspire-AppHost naar diagram in je pull request

**Een pull request bevat vaak code genoeg. Als je ook wilt laten zien hoe de resources in je Aspire-AppHost aan elkaar refereren, kun je die grafiek exporteren als Mermaid-tekst en in GitHub laten renderen. Geen apart diagram dat je met de hand moet bijwerken: de route loopt van een draaiende AppHost naar een deelbaar tekstfragment.**

Aspire kan informatie ophalen over resources in een draaiende AppHost, waaronder de resourcegrafiek en de referenties ertussen. Met Aspire 17 kun je die grafiek via `aspire describe` exporteren naar Mermaid. Dat is diagramtekst die GitHub kan omzetten naar een visualisatie.

Een export maak je bijvoorbeeld zo:

```bash
aspire describe --format Mermaid > resources.mmd
```

De opdracht haalt resource-informatie op bij een **draaiende** AppHost en schrijft de Mermaid-uitvoer naar `resources.mmd`. Het resultaat is tekst, zonder Markdown-codefences. Dat onderscheid is handig: de export is een bestand dat je kunt bekijken of elders kunt opnemen, maar om Mermaid in een GitHub-pull-requestbeschrijving te laten renderen, moet je de inhoud daar zelf in een codeblok met het label `mermaid` zetten.

In de PR-beschrijving ziet de omhulling er bijvoorbeeld zo uit:

````markdown
```mermaid
[plak hier de inhoud van resources.mmd]
```
````

De tekst tussen de fences vervang je dus door de daadwerkelijk gegenereerde Mermaid-uitvoer; de placeholder hierboven hoort er niet letterlijk in. GitHub ondersteunt Mermaid-diagrammen in pull requests en andere plekken. Aspire noemt een PR-beschrijving ook als mogelijke bestemming voor de export ([Aspire CLI-referentie](https://aspire.dev/reference/cli/commands/aspire-describe/), [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams), [Aspire-blog](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/)).

Voor .NET- en Azure-teams is vooral die overdracht interessant: de AppHost-grafiek wordt tekst die je makkelijk naast de wijziging kunt delen. Denk aan een PR waarin je resources of hun referenties aanpast; een diagram kan dan context geven bij de code, zonder dat je de grafiek handmatig hoeft na te tekenen. Dat is een bruikbare manier om de wijziging te presenteren, geen garantie op een bepaald reviewresultaat.

Houd wel scherp wat je deelt. De uitvoer is een momentopname van de resource-referenties van de AppHost op het moment van die opdracht. Het is geen overzicht van alle runtime-calls en ook niet automatisch een volledige architectuurkaart van je applicatie. Juist als compact beeld van de AppHost-grafiek kan Mermaid in een PR handig zijn. Probeer de export eens bij een wijziging waar de relaties tussen resources ertoe doen; de stap van CLI-uitvoer naar deelbaar diagram is klein.