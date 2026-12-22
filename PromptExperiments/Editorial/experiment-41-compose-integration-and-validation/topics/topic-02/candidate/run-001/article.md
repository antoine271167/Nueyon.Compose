# Van Aspire-resourcegraph naar Mermaid-diagram in je pull request

**Een wijziging in een AppHost is soms makkelijker te bespreken als je ook kunt zien hoe de resources zich tot elkaar verhouden. Aspire 17 maakt dat delen eenvoudig: exporteer de resourcegraph als Mermaid-tekst en zet die in je pull-requestbeschrijving.**

Een resourcegraph van een draaiende Aspire AppHost laat de relaties tussen de resources zien. Dat is een nuttig stukje context wanneer je een wijziging bespreekt: niet alleen *wat* er is aangepast, maar ook hoe de resources in de AppHost met elkaar samenhangen.

Met Aspire 17 kun je die graph exporteren met:

```sh
aspire describe --format mermaid
```

De opdracht levert Mermaid-tekst op. Neem die uitvoer over in de beschrijving van je pull request, tussen een code fence met het label `mermaid`:

````markdown
```mermaid
[plak hier de uitvoer van de opdracht]
```
````

GitHub rendert Mermaid in zo’n codeblok als diagram. Zo staat er bij de beschrijving van je wijziging een deelbare weergave van de resource-relaties. Je hoeft dus niet zelf een diagram te tekenen om die context aan je pull request toe te voegen.

De reikwijdte is daarbij belangrijk: de resourcegraph beschrijft relaties tussen resources. Zie hem niet als een overzicht van alle calls die tijdens runtime plaatsvinden, of als garantie dat een reviewer er meteen het antwoord in vindt. Het is een diagram van de graph, geen complete uitleg van je applicatie.

Voor mij zit de aantrekkingskracht juist in die bescheiden stap van CLI-uitvoer naar een diagram dat naast de codewijziging kan staan. Bijvoorbeeld bij een pull request dat een AppHost betreft: de auteur kan de resourcegraph opnemen, zodat lezers de relaties kunnen bekijken terwijl ze de beschrijving lezen. Of dat een review makkelijker maakt, hangt natuurlijk af van de wijziging en de vraag van de reviewer; de feature levert vooral een concrete manier om die context te delen.

Als je Aspire 17 gebruikt, is `aspire describe --format mermaid` een kleine, laagdrempelige ontdekking om uit te proberen. Een Mermaid-codeblok in je volgende pull request is genoeg om te zien of zo’n diagram voor jouw team bruikbare context toevoegt.