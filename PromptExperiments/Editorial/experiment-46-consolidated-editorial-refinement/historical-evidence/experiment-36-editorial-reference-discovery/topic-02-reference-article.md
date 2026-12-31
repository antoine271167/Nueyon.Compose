# Aspire exporteert je resourceoverzicht naar Mermaid

**Een architectuurplaatje bij een pull request is handig — zolang iemand het ook bijwerkt. In de [aankondiging van Aspire 17](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) kwam ik een praktische mogelijkheid tegen: je kunt het resourceoverzicht van een draaiende Aspire-app exporteren naar Mermaid. Daarmee heb je vanuit je AppHost een startpunt voor het diagram bij je toelichting. Dat is vooral handig wanneer je een wijziging aan meerdere onderdelen wilt uitleggen.**

Aspire brengt services, databases, containers en hun afhankelijkheden samen in code. De AppHost beschrijft hoe die onderdelen bij elkaar horen. De Aspire CLI kan dat overzicht ophalen; [Mermaid](https://mermaid.js.org/intro/) zet een tekstuele diagramdefinitie vervolgens om in een visuele weergave.

De samenwerking is dus overzichtelijk: de AppHost levert de informatie over je resources, de CLI maakt er Mermaid-tekst van en een omgeving zoals GitHub toont het diagram.

## Van draaiende app naar diagram

Start je AppHost en voer dit commando uit:

```bash
aspire describe --format Mermaid > resources.mmd
```

Het bestand bevat de onderdelen en hun onderlinge verwijzingen als Mermaid-syntaxis. Met `--apphost` kun je een specifieke draaiende AppHost aanwijzen. De [CLI-documentatie](https://aspire.dev/reference/cli/commands/aspire-describe/) beschrijft de opties en uitvoer.

Voor een app met een frontend, API, database en cache kan een eenvoudig voorbeeld er zo uitzien:

```mermaid
flowchart LR
    Frontend --> API
    API --> Database
    API --> Cache
```

Dit voorbeeld laat het idee zien; de export gebruikt de resources en verwijzingen uit je eigen AppHost.

## Handig bij je volgende pull request

Stel dat je een cache toevoegt aan een bestaande API. In je pull request beschrijf je de wijziging en zet je het nieuwe resourceoverzicht erbij. Een reviewer ziet daarmee welke onderdelen bij de wijziging betrokken zijn en hoe ze volgens de AppHost samenhangen.

GitHub rendert Mermaid in onder andere pull requests, issues en Markdown-bestanden. Je plakt de inhoud van `resources.mmd` daarvoor in een codeblok met taalidentifier `mermaid`. Die omlijsting voeg je zelf toe. De [GitHub-documentatie](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) laat de notatie zien.

Iedere export is een momentopname van de resourceverwijzingen in je draaiende AppHost. Na een wijziging exporteer je opnieuw. Daarmee kun je het diagram bijwerken op het moment dat je de wijziging uitlegt.

Voor mij zit daar de aantrekkingskracht: je hebt de onderdelen al in Aspire beschreven, en kunt diezelfde informatie nu ook visueel delen. Een handige optie die ik bij een volgend pull request graag zou proberen.
