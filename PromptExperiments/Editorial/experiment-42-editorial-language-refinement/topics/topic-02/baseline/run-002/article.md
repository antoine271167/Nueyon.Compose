# Van Aspire-resourcegraph naar Mermaid-diagram in je pull request

**Een resourcegraph is handig om te bekijken, maar soms wil je die ook delen waar het ontwikkelwerk besproken wordt. Aspire 17 biedt daarvoor een concrete route: exporteer de graph als Mermaid-tekst en zet die in de beschrijving van een pull request. GitHub kan die daar als diagram weergeven.**

Een Aspire-app heeft een resourcegraph die hoort bij een draaiende AppHost. Die graph is gebaseerd op verwijzingen tussen resources. Met de Aspire CLI kun je hem als Mermaid-tekst exporteren:

```bash
aspire describe --format mermaid
```

De uitvoer kun je vervolgens in de pull-requestbeschrijving zetten, in een Markdown-codeblok met het label `mermaid`:

````markdown
```mermaid
[Mermaid-uitvoer van aspire describe]
```
````

GitHub rendert Mermaid in zo’n blok als diagram. Zo loopt de route van de draaiende AppHost, via een tekstuele export, naar een diagram dat je in de pull request kunt delen.

De kleine maar belangrijke nuance: dit is een weergave van de resourcegraph op basis van resourceverwijzingen. Zie het dus niet als een compleet architectuurdiagram, en ook niet als een registratie van interacties tijdens runtime. Wat je deelt, is specifiek die graph.

Voor .NET- en Azure-teams is dit een bruikbaar detail om te kennen, ook als AI niet op je dagelijkse ontwikkelpad ligt: het gaat om het zichtbaar maken van een bestaande Aspire-graph in een bekende plek voor codewijzigingen. Naar mijn idee is juist die eenvoudige koppeling het interessante deel. Je hoeft geen nieuw diagramformaat te bedenken; je kunt de export opnemen in een pull request en daar laten renderen.

Heb je een draaiende AppHost, dan is `aspire describe --format mermaid` een concrete manier om te ontdekken hoe die resourcegraph eruitziet als Mermaid — en om die export eventueel in een pull request te delen.