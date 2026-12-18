# Van Aspire-resourceoverzicht naar Mermaid-diagram

**Een architectuurplaatje bij een pull request is handig — zolang iemand het ook bijwerkt. Aspire 17 biedt een kleine stap richting minder handwerk: de Aspire CLI kan de resourceoverzicht van een draaiende applicatie exporteren als Mermaid-tekst. Die tekst kun je vervolgens laten weergeven als diagram. [Maddy Montaquila beschreef de mogelijkheid op het Aspire Blog](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/).**

Aspire brengt services, databases, containers en hun afhankelijkheden samen in code. De AppHost beschrijft hoe die onderdelen bij elkaar horen. Met `aspire describe` haalt de CLI informatie op over een draaiende AppHost. Standaard krijg je een tabel; met Mermaid als uitvoerformaat krijg je diagramtekst. [Mermaid](https://mermaid.js.org/intro/) zet zo’n tekstuele definitie om in een visuele weergave.

Bijvoorbeeld:

```bash
aspire describe --format Mermaid > resources.mmd
```

De uitvoer is Mermaid-syntaxis voor een flowchart, zonder Markdown-codeblok eromheen. Wil je het diagram in een GitHub-pull-requestbeschrijving plaatsen, voeg dan zelf de omlijsting toe:

````markdown
```mermaid
flowchart LR
...
```
````

GitHub kan Mermaid-diagrammen weergeven in onder meer pull requests, issues en Markdown-bestanden; de [GitHub-documentatie](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) beschrijft de vereiste codebloknotatie.

## Handig bij wijzigingen aan je AppHost

Stel, een pull request verandert resources of verwijzingen in een Aspire-app. Je kunt de AppHost starten, de graaf exporteren en het diagram bij de toelichting zetten. Dat geeft reviewers een visueel overzicht van het resourcemodel zonder dat ze eerst alle relevante configuratiecode hoeven te reconstrueren. Dat is een praktische toepassing van de gedocumenteerde functies, geen gemeten tijdsbesparing.

De export toont resources en gerichte verbindingen op basis van verwijzingen in de AppHost. Dat onderscheid is belangrijk: het diagram is geen trace van alle aanroepen die tijdens runtime werkelijk over het netwerk lopen. Het is ook geen volledige architectuurcontrole.

## Een momentopname, geen live document

Er zijn een paar voorwaarden en grenzen. Er moet een passende AppHost draaien; met `--apphost` kun je een specifieke AppHost aanwijzen. Verborgen resources kun je desgewenst meenemen met `--include-hidden`. De uitvoer is een momentopname per aanroep: Mermaid ondersteunt hier geen `--follow`. Parameters, endpoints, configuratiewaarden en resourcestatus staan bovendien niet in de graaf. Verandert de applicatie, dan moet je dus opnieuw exporteren. [De CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de opties en uitvoer.

Voor een pull request of onboardinggesprek kan zo’n diagram een compacte aanvulling op code en tekst zijn. Vooral aantrekkelijk is dat de bron uit je AppHost komt, terwijl de presentatie in een vertrouwde plek als GitHub kan staan. Verwacht alleen geen automatisch bijgewerkt of alomvattend plaatje: de export beantwoordt vooral de vraag *welke resources en verwijzingen beschrijft deze AppHost?*

**Bronnen:** [Aspire Blog](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/), [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/), [Mermaid Quickstart](https://mermaid.js.org/intro/), [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams).