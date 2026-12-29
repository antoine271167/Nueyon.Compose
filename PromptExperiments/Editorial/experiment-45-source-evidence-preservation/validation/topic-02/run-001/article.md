# Van draaiende Aspire-AppHost naar diagram in je pull request

**Hoe ziet de resourcegraph van je Aspire-app eruit? Met Aspire 17 kun je die uit een draaiende AppHost exporteren als Mermaid-tekst. Plak die in een GitHub-pull-request en je hebt een compacte diagramweergave om bij je code te delen. Geen AI-ervaring nodig — wel een AppHost die draait.**

Een AppHost is niet alleen handig om resources te beschrijven; Aspire kan ook resource-informatie ophalen van een draaiende AppHost, waaronder de graph en de referenties tussen resources. Met `aspire describe` kun je die graph exporteren als Mermaid-broncode. Dat is tekst voor een diagram, geen afbeelding en ook geen Markdown-wrapper.

De export maak je zo:

```bash
aspire describe --format Mermaid > resources.mmd
```

Daarna kun je de tekst uit `resources.mmd` opnemen in een pull-requestbeschrijving. GitHub rendert Mermaid op ondersteunde plekken, waaronder pull requests. Zet de export daarvoor in een fenced code block met het label `mermaid`:

````markdown
```mermaid
[plak hier de geëxporteerde Mermaid-tekst]
```
````

Dat onderscheid is klein, maar nuttig om te weten: Aspire levert de diagramtekst; de code fence vertelt GitHub dat het die tekst als Mermaid moet weergeven. De [Aspire CLI-referentie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de exportoptie. GitHub legt het renderen uit in [Creating diagrams](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). Ook de [Aspire 17-aankondiging](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) noemt een PR-beschrijving als mogelijke plek voor de export.

Waar is dat handig voor? Stel dat je in een PR wijzigingen aan een AppHost bespreekt. Je kunt de bijbehorende graph toevoegen, zodat lezers de resources en hun referenties naast de code kunnen bekijken. Dat maakt de structuur deelbaar in een vorm die GitHub kan tonen. Het zegt op zichzelf niets over hoe een review verloopt — maar het geeft je wel een eenvoudige manier om die graph mee te leveren.

Wel goed om de afbeelding niet méér te laten zeggen dan ze doet: dit is een snapshot van de resource-referenties in de AppHost. Het is geen overzicht van alle runtime-calls en evenmin de volledige architectuur van je applicatie. Zie het dus als een compacte kaart van de AppHost-graph, niet als een live trace van alles wat je systeem doet.

Als je Aspire 17 gebruikt, is dit een laagdrempelige ontdekking: laat de AppHost draaien, exporteer de graph en probeer de Mermaid-tekst eens in een PR. Soms is een klein diagram precies de context die je bij een codewijziging wilt meesturen.
