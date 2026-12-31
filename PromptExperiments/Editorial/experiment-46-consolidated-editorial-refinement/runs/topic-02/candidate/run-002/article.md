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