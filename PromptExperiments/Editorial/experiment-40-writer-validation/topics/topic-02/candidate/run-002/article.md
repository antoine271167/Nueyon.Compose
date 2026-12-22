# Van Aspire-resourcegraph naar diagram in je pull request

**Een resourcegraph hoeft niet in een terminalvenster te blijven staan. Met Aspire 17 kun je de graph van een draaiende AppHost als Mermaid-tekst exporteren en in een pull-requestbeschrijving zetten. GitHub rendert die daar als diagram.**

Dat is een kleine, concrete manier om een Aspire-graph te delen op een plek waar je al wijzigingen bespreekt. Geen extra diagram-editor nodig: de stap van export naar embedden bestaat uit tekst kopiëren.

## De uitvoer is Mermaid-tekst

Aspire 17 biedt hiervoor dit CLI-commando:

```bash
aspire describe --format mermaid
```

Het commando beschrijft de resourcegraph van een draaiende AppHost en geeft de uitvoer als Mermaid-tekst. Die tekst kun je opnemen in de pull-requestbeschrijving in een fenced code block met het label `mermaid`:

````markdown
```mermaid
[plak hier de Mermaid-uitvoer van het commando]
```
````

Vervang de aanwijzing tussen de haakjes door de daadwerkelijke uitvoer. GitHub herkent het `mermaid`-label en rendert de inhoud als diagram.

## Een gedeelde graph, geen totaalplaatje

De graph is gebaseerd op resourceverwijzingen. Zie hem dus niet als een complete architectuurtekening of als een verslag van interacties tijdens runtime. De waarde hier is juist bescheidener: je kunt de resourcegraph die Aspire weergeeft exporteren en als diagram delen in een pull request.

Wil je dit proberen, dan is de route eenvoudig: start je AppHost, voer het commando uit en plak de Mermaid-uitvoer in de beschrijving van een pull request. Zo wordt een CLI-export ook iets dat je rechtstreeks in je ontwikkelworkflow kunt opnemen.