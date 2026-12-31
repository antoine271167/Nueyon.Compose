# Zet de Aspire-resourcegraph in je pull request

**Met Aspire 17 kun je de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst. Plak die tekst in een `mermaid`-codeblok in GitHub en je pull request bevat een diagram dat direct bij de wijziging staat.**

Een AppHost beschrijft resources en hun onderlinge referenties. Met `aspire describe` haalt de Aspire CLI informatie op over een draaiende AppHost, waaronder die resourcegraph. Geef `--format Mermaid` mee om de graph als diagramtekst uit te voeren. Bijvoorbeeld:

```bash
aspire describe --format Mermaid > resources.mmd
```

De CLI schrijft de Mermaid-tekst naar `resources.mmd`; hij voegt geen Markdown-code fences toe. De [Aspire CLI-documentatie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft zowel het ophalen van de resource-informatie als deze exportoptie.

Dat maakt een PR een handige plek om de graph te delen. Denk bijvoorbeeld aan een wijziging waarbij je resources in de AppHost toevoegt of aanpast. Je kunt de geëxporteerde tekst in de PR-beschrijving zetten en die omringen met een code fence met het label `mermaid`. GitHub herkent dat label en kan de inhoud als diagram weergeven op plekken waar Mermaid wordt ondersteund. Zie ook de uitleg van GitHub over [diagrammen maken](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). Aspire noemt een PR-beschrijving zelf als mogelijke toepassing van de export in [de aankondiging van Aspire 17](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/).

Er zit één kleine, maar belangrijke stap tussen export en weergave: de code fence hoort bij Markdown in GitHub, niet bij de uitvoer van `aspire describe`. Kopieer dus de inhoud van het bestand in een `mermaid`-blok; alleen de losse exporttekst is nog geen compleet Markdown-blok.

Zie het diagram wel voor wat het is: een momentopname van de resourcegraph en referenties van de AppHost op het moment van uitvoeren. Het geeft niet alle runtime-calls of de volledige architectuur van je applicatie weer. Voor een compacte, deelbare weergave van AppHost-resources in een PR is de route eenvoudig: exporteer de graph terwijl de AppHost draait en plaats de Mermaid-tekst in GitHub.