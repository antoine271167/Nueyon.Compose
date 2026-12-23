# Van draaiende AppHost naar Mermaid-diagram in je pull request

**Een architectuurplaatje hoeft niet met de hand getekend te worden. Aspire 17 kan de resource graph van een draaiende AppHost exporteren als Mermaid-tekst — en die kun je delen in een GitHub-pull request. Handig als je wilt laten zien hoe de onderdelen van je AppHost zich tot elkaar verhouden, zonder te doen alsof één diagram de hele applicatie beschrijft.**

De opdracht is:

```bash
aspire describe --format mermaid
```

Het commando geeft Mermaid-tekst terug. Dat is de beschrijving van een diagram, niet meteen een kant-en-klare GitHub-rendering: de uitvoer bevat zelf geen Markdown-codefences. Wil je het diagram in een pull request laten weergeven, dan moet je de tekst in GitHub in een codeblok zetten met het label `mermaid`:

````markdown
```mermaid
[plak hier de Mermaid-tekst uit het commando]
```
````

Vervang de tekst tussen de haken door de uitvoer van het commando. GitHub herkent het gelabelde codeblok en rendert de Mermaid-weergave. Zo kun je bijvoorbeeld bij een wijziging in de AppHost een diagram toevoegen aan de pull request, zodat reviewers ook de resource graph kunnen bekijken. Dat is een mogelijke toepassing; het is geen garantie dat reviews daardoor anders verlopen.

Een belangrijke nuance: de diagramweergave gaat over de **resource graph van de AppHost**. Het is dus geen kaart van elke runtime-call die door je applicatie loopt. Zie het als een overzicht van de resources die de AppHost beschrijft, niet als een volledig spoorboekje van al het gedrag tijdens runtime.

Voor .NET- en Azure-teams is juist die afbakening nuttig om scherp te houden. Een diagram in een pull request kan context geven bij de AppHost, maar vertelt niet automatisch het hele verhaal van je systeem. Met `aspire describe --format mermaid` heb je in Aspire 17 in elk geval een gedocumenteerde manier om die resource graph als compacte Mermaid-weergave te delen. Probeer het eens bij een wijziging waarbij zo’n overzicht extra context kan geven.