# Zet je Aspire-resourcegraph in je pull request

**Een AppHost beschrijft niet alleen welke resources bij je applicatie horen, maar ook hoe ze met elkaar verbonden zijn. Met Aspire 17 kun je die resourcegraph als Mermaid-tekst exporteren en delen in een GitHub-pull request. Geen losse schets nodig: wel een handig overzicht van de structuur die je AppHost beschrijft.**

Werk je aan een .NET-applicatie met Aspire, dan is de AppHost een plek waar je resources en hun onderlinge relaties kunt bekijken. Dat overzicht kan nuttig zijn wanneer een wijziging nieuwe verbindingen toevoegt of de bestaande structuur verandert. Alleen: een grafiek uitleggen met een paar zinnen in een pull request is soms wat minder overzichtelijk dan de grafiek zelf.

Aspire 17 biedt hiervoor `aspire describe --format mermaid`. De CLI haalt de resourcegraph op bij een draaiende AppHost en schrijft die als Mermaid-tekst uit. Je kunt de uitvoer bijvoorbeeld bewaren in een bestand:

```bash
aspire describe --format mermaid > resources.mmd
```

Er is wel een voorwaarde: de bijbehorende AppHost moet draaien wanneer je de CLI de graph laat ophalen. Daarna kun je de Mermaid-uitvoer kopiëren naar de beschrijving van je pull request.

## Van Mermaid-tekst naar diagram

GitHub kan Mermaid weergeven als diagram wanneer de tekst in een fenced code block met het label `mermaid` staat. De uitvoer van Aspire bevat die Markdown-code fence zelf niet; die voeg je dus toe bij het plaatsen:

````markdown
```mermaid
[plak hier de Mermaid-uitvoer]
```
````

De tekst tussen de fences vervang je door de inhoud die Aspire heeft gegenereerd. Zo staat het diagram direct bij de uitleg van je wijziging. Dat maakt dit een concrete manier om de AppHost-structuur te delen op de plek waar je pull request wordt besproken.

Belangrijk is wat die graph wél en niet laat zien. De verbindingen zijn gebaseerd op resource references in de AppHost-graph. Het diagram is dus geen weergave van daadwerkelijk netwerkverkeer tijdens runtime. Zie het als een overzicht van de relaties die je AppHost beschrijft, niet als een trace van calls die je applicatie echt heeft uitgevoerd.

Voor wie Mermaid nog niet gebruikt: je hoeft de graph niet zelf op te bouwen om deze workflow te proberen. Laat Aspire de tekst exporteren, zet die in een `mermaid`-codeblok en kijk of het overzicht je pull request helpt de wijziging duidelijker te presenteren. Dat is een kleine, tastbare toepassing van `aspire describe`—met de juiste verwachting erbij over wat het diagram voorstelt.

Meer details: [Aspire 17](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/), de [`aspire describe`-CLI-referentie](https://aspire.dev/reference/cli/commands/aspire-describe/) en GitHubs uitleg over [diagrammen in Markdown](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams).