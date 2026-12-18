# Aspire kan zijn resourceoverzicht nu exporteren naar Mermaid

**Een draaiende Aspire-app kan met één CLI-opdracht worden omgezet in Mermaid-tekst. Daarmee wordt het makkelijker om de resources en hun verwijzingen te delen in bijvoorbeeld een pull request — zolang je het diagram niet verwart met een trace van werkelijk netwerkverkeer.**

Aspire brengt services, databases, containers en hun afhankelijkheden samen in code. De AppHost is het project waarin die applicatie wordt samengesteld. Sinds de aankondiging van Aspire 17 is er een manier om de resourceoverzicht van een draaiende AppHost als Mermaid-diagrambron af te drukken: `aspire describe --format mermaid`. Ook het Aspire-dashboard kan de graaf exporteren. [Aspire Blog](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) · [CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

Mermaid is een tekstformaat voor diagrammen. Een renderer zet de beschrijving van knooppunten en verbindingen om in een visuele weergave. De export van Aspire is dus tekst die je kunt bewaren, delen of laten renderen — geen afbeelding van zichzelf. [Mermaid Quickstart](https://mermaid.js.org/intro/)

## Exporteren vanaf de opdrachtregel

De CLI-reference geeft dit voorbeeld:

```bash
aspire describe --format Mermaid > resources.mmd
```

Standaard toont `aspire describe` een tabel; met het Mermaid-formaat wordt de uitvoer diagramtekst. De naam van het formaat is niet hoofdlettergevoelig. De uitvoer begint als `flowchart LR` en bevat geen Markdown-codeblok eromheen. Door `>` te gebruiken, sla je de standaarduitvoer op in `resources.mmd`. [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

Er moet een passende AppHost draaien, want de CLI haalt de resourcegegevens op uit een draaiende applicatie. Als er meerdere AppHosts in beeld zijn, kun je met `--apphost` het pad naar de gewenste AppHost opgeven. Met `--include-hidden` neem je ook verborgen resources mee. Verwijzingen naar resources buiten de gekozen selectie worden weggelaten. [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

## Wat het diagram wel en niet laat zien

De export beschrijft de resourceoverzicht van de AppHost. Aspire maakt Mermaid-knooppunten met vaste identifiers, escaped labels voor resources en gerichte verbindingen op basis van resourceverwijzingen. Die verbindingen zijn **geen** weergave van alle aanroepen die tijdens runtime werkelijk over het netwerk hebben plaatsgevonden. [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

Het diagram is bovendien een momentopname per aanroep. Mermaid-export ondersteunt `--follow` niet en de graaf bevat geen parameters, endpoints, configuratiewaarden of resourcestatus. Het exportbestand wordt dus niet vanzelf bijgewerkt wanneer de applicatie verandert. Voortgangs- en informatiemeldingen gaan naar stderr; de omleiding van stdout naar een bestand slaat alleen de diagrambron op. [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

## Een diagram bij een pull request

Stel: een ontwikkelaar verandert in een pull request de resources of verwijzingen in een Aspire-app. Die kan de AppHost starten, de resourceoverzicht exporteren en het diagram naast de uitleg zetten. Dat kan lezers helpen om het resourcemodel in één oogopslag te bekijken.

Op GitHub kun je Mermaid renderen in onder meer pull requests, issues, discussies, wiki’s en Markdown-bestanden. Daarvoor moet de Mermaid-definitie in een codeblok met de taalidentifier `mermaid` staan. Omdat Aspire die codeblokomsluiting niet exporteert, voeg je die zelf toe wanneer je de tekst in een GitHub-beschrijving plakt. [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) · [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

Een **illustratief**, niet daadwerkelijk door Aspire geëxporteerd voorbeeld zou er zo uit kunnen zien:

```mermaid
flowchart LR
    Frontend --> API
    API --> Database
    API --> Cache
```

De precieze resources en verbindingen in een echte export volgen uit de eigen AppHost; dit voorbeeld legt dus geen vast Aspire-uitvoerformaat vast. Dezelfde aanpak kan ook bruikbaar zijn voor een onboardinggesprek of een architectuurbespreking. Of het diagram helpt, hangt af van de vraag die je ermee wilt beantwoorden. De export biedt een deelbaar overzicht van resourceverwijzingen, maar op zichzelf geen volledige architectuurcontrole of runtime-analyse. [Aspire Blog](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) · [Aspire CLI-reference](https://aspire.dev/reference/cli/commands/aspire-describe/)

## Bronnen

- [Aspire Blog: “Keep your agent current, without the repo clutter”](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) — Maddy Montaquila, 17 november 2026.
- [Aspire CLI-reference: `aspire describe`](https://aspire.dev/reference/cli/commands/aspire-describe/)
- [Mermaid Quickstart](https://mermaid.js.org/intro/)
- [GitHub Docs: Creating diagrams](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)