# Van AppHost naar Mermaid: deel je Aspire-resourcegraph in een pull request

**Een diagram van je Aspire-resources hoeft niet in een wiki te blijven hangen. Met `aspire describe --format mermaid` haal je de resourcegraph van een draaiende AppHost op als Mermaid-tekst. Zet die in een Mermaid-codeblok en je kunt de graph rechtstreeks in een GitHub-pull-request delen. Handig om samen naar resourceverwijzingen te kijken — zolang je het niet aanziet voor een kaart van al het runtimeverkeer.**

Een Aspire-app heeft een resourcegraph die bij de AppHost hoort. Die graph laat zien hoe resources naar elkaar verwijzen. Denk aan een praktisch reviewmoment: iemand wil begrijpen welke resources aan elkaar gekoppeld zijn, zonder zelf de applicatie op te starten en door de configuratie te bladeren. Een diagram kan dan een nuttig gesprekspunt zijn.

Daarvoor moet wel de bijbehorende AppHost draaien. Het commando haalt de graph op bij een actieve AppHost; zonder die voorwaarde is er dus geen graph om te beschrijven. Voer vervolgens uit:

```sh
aspire describe --format mermaid
```

De uitvoer is Mermaid-tekst. Om die in een GitHub-pull-request als diagram te laten weergeven, plaats je de tekst tussen een code fence met het label `mermaid`:

````markdown
```mermaid
[plak hier de uitvoer van aspire describe]
```
````

De placeholder is natuurlijk geen Mermaid-diagram: vervang die door de daadwerkelijke uitvoer. Het belangrijke stapje is het label `mermaid`; daarmee geef je aan dat de inhoud als Mermaid bedoeld is.

## Een graph is geen verkeerslog

De diagramweergave vertelt je iets over de resourceverwijzingen in de AppHost. Ze registreert niet welke netwerkcalls tijdens een run werkelijk zijn uitgevoerd. Zie het dus als een deelbare weergave van relaties in het AppHost-model, niet als een compleet architectuuroverzicht of een observability-tool.

Dat onderscheid maakt de functie juist prettig eenvoudig: je kunt de graph naast een wijziging delen en er gericht vragen over stellen, zonder er meer uit af te leiden dan erin staat. Voor een gesprek over resourceverwijzingen is dat een toegankelijke ingang — en de drempel is laag: een draaiende AppHost, één commando en een Mermaid-codeblok.