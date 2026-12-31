# Zet de Aspire-resourcegraph in je pull request

**Met Aspire 17 kun je de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst. Zet die tekst in een `mermaid`-codeblok in GitHub en je pull request bevat een diagram naast de wijziging.**

Een AppHost beschrijft resources en hun onderlinge referenties. Met `aspire describe` haalt de Aspire CLI informatie op over een draaiende AppHost, waaronder de resourcegraph. Geef `--format Mermaid` mee om die graph als Mermaid-tekst uit te voeren:

```bash
aspire describe --format Mermaid > resources.mmd
```

De CLI schrijft de Mermaid-tekst naar `resources.mmd`, zonder Markdown-code fences. De [Aspire CLI-documentatie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft het ophalen van resource-informatie en de Mermaid-export.

Een pull request is een handige plek om de graph te delen, bijvoorbeeld bij een wijziging aan de resources in je AppHost. Zet de geëxporteerde tekst in de PR-beschrijving en omring die met een code fence met het label `mermaid`. GitHub kan de inhoud dan als diagram weergeven op plekken waar Mermaid wordt ondersteund. Zie de uitleg van GitHub over [diagrammen maken](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). Ook de [aankondiging van Aspire 17](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) noemt een PR-beschrijving als mogelijke toepassing.

De export is een momentopname van de resourcegraph en referenties die bij die uitvoering uit de draaiende AppHost zijn opgehaald. Je ziet er niet alle runtime-calls of de volledige architectuur van je applicatie in. Het is wel een compacte manier om de AppHost-resources en hun onderlinge referenties in je PR te tonen.