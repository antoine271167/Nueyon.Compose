# Van Aspire-resourcegraph naar diagram in je pull request

**Een Aspire-resourcegraph hoeft niet in je terminal te blijven hangen. Met `aspire describe --format mermaid` exporteer je de graph van een draaiende AppHost als Mermaid-tekst. Plak die in de beschrijving van een GitHub-pull request en GitHub kan er een diagram van maken. Een kleine, concrete manier om te laten zien welke resources bij je AppHost horen.**

## Van uitvoer naar afbeelding

Een Aspire-applicatie heeft een resourcegraph die hoort bij de draaiende AppHost. De Aspire CLI kan die graph weergeven als Mermaid:

```text
aspire describe --format mermaid
```

De uitvoer is tekst, geen afbeelding. Dat is juist handig: in een pull-requestbeschrijving kun je de tekst in een fenced code block met het label `mermaid` zetten. GitHub rendert zulke Mermaid-blokken als diagram.

De vorm ziet er bijvoorbeeld zo uit; vervang de placeholder door de daadwerkelijke uitvoer van de CLI:

````markdown
```mermaid
[plak hier de Mermaid-uitvoer]
```
````

Daarmee loopt het pad dus van een draaiende AppHost, via een resourcegraph in Mermaid-formaat, naar een diagram in de PR. Je hoeft de graph niet eerst zelf als afbeelding te maken om hem daar te delen.

## Wat je hiermee deelt — en wat niet

De graph is gebaseerd op resource references. Zie het diagram daarom als een weergave van die resourcegraph, niet als een compleet architectuurdiagram of een registratie van interacties tijdens runtime. Dat onderscheid is belangrijk: een diagram kan er overzichtelijk uitzien zonder alles te laten zien wat je over een systeem zou willen weten.

Voor Aspire-gebruikers is dit vooral een bruikbare deelvorm. Als de resourcegraph relevant is voor een wijziging, kun je hem rechtstreeks opnemen in de plek waar je de wijziging beschrijft. Het diagram doet daarmee niet automatisch iets met de review of de discussie; het maakt de geëxporteerde graph simpelweg beschikbaar in de pull request.

Werk je met Aspire en wil je de resourcegraph delen? Probeer dan `aspire describe --format mermaid` op een draaiende AppHost en kijk of de uitvoer context toevoegt aan je volgende PR.