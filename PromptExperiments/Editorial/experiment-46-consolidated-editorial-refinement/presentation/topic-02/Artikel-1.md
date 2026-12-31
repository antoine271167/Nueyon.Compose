# Van Aspire AppHost naar diagram in je pull request

**Wil je in een pull request laten zien hoe de resources in je Aspire-app met elkaar samenhangen? Met Aspire 17 kun je de resource graph van een draaiende AppHost exporteren als Mermaid-tekst. Zet die tekst in een `mermaid`-codeblok en GitHub maakt er een diagram van. Een kleine, concrete handoff van je lokale ontwikkelomgeving naar je PR.**

Aspire kan informatie ophalen over resources in een draaiende AppHost, waaronder de resource graph en de verwijzingen tussen resources. Met `aspire describe` exporteer je die informatie. Geef `--format Mermaid` mee en je krijgt Mermaid-brontekst:

```bash
aspire describe --format Mermaid > resources.mmd
```

Het resultaat in `resources.mmd` is diagramtekst, geen kant-en-klaar Markdown-blok. Dat onderscheid is handig om te weten: Aspire levert de inhoud; GitHub heeft een code fence met het label `mermaid` nodig om die inhoud als diagram weer te geven.

## Van export naar PR

Je kunt de geëxporteerde tekst bijvoorbeeld in de beschrijving van een pull request plakken, tussen de Mermaid-fences:

~~~~markdown
```mermaid
[plak hier de inhoud van resources.mmd]
```
~~~~

GitHub rendert Mermaid-diagrammen in pull requests en op andere ondersteunde plekken. Zo kun je een compacte weergave van de AppHost-resourcegraph delen naast de codewijziging zelf. Dat is een bruikbare optie wanneer de relaties tussen resources context geven bij wat je bespreekt — zonder dat je daarvoor een diagram met de hand hoeft over te tekenen.

Wel is het diagram een momentopname van de resourceverwijzingen die de AppHost bij die uitvoering beschrijft. Het is dus geen kaart van alle calls die tijdens runtime plaatsvinden en ook geen volledige weergave van de architectuur van je applicatie. Als de graph verandert en je de bijgewerkte versie wilt delen, voer je de export opnieuw uit.

Voor .NET- en Azure-teams is dit vooral een laagdrempelige manier om Aspire-informatie mee te nemen naar een plek waar veel technische afstemming al plaatsvindt: de pull request. Geen groot nieuw proces, gewoon tekst die je kunt bewaren, delen en laten renderen. Probeer het eens bij een wijziging waarbij de resource graph relevant is, en kijk of zo’n diagram de juiste context geeft.

Meer details staan in de [Aspire CLI-referentie voor `aspire describe`](https://aspire.dev/reference/cli/commands/aspire-describe/) en de [GitHub-documentatie over Mermaid-diagrammen](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). De Aspire-aankondiging noemt een pull-requestbeschrijving ook als mogelijke plek voor de export: [Keep your agent current, without the repo clutter](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/).