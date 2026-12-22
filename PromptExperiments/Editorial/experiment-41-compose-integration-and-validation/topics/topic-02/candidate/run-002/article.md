# Van draaiende AppHost naar diagram in je pull request

**Een resourcegraph hoeft niet in een terminal te blijven steken. Met Aspire 17 kun je die als Mermaid-tekst exporteren en in een pull-requestbeschrijving zetten, waar GitHub er een diagram van maakt. Een kleine stap van CLI-uitvoer naar iets dat je team direct kan bekijken.**

Een Aspire-app heeft een resourcegraph die hoort bij een draaiende AppHost. Die graph laat resources en hun onderlinge resourceverwijzingen zien. Dat is handige context om te delen wanneer je aan een wijziging werkt — zonder dat je daarvoor zelf een diagram hoeft over te tekenen.

Met de Aspire CLI exporteer je de graph als Mermaid-tekst:

```bash
aspire describe --format mermaid
```

De uitvoer kun je vervolgens in de beschrijving van een pull request plakken. Zet de tekst in een fenced code block met het label `mermaid`; GitHub rendert dat als diagram:

````markdown
```mermaid
(plak hier de Mermaid-uitvoer)
```
````

Dat is de hele route: een draaiende AppHost, `aspire describe`, en de gegenereerde tekst in de PR. Voor Aspire-gebruikers is dit een concrete manier om de resourcegraph te delen in een plek waar codewijzigingen al worden besproken.

Wel goed om scherp te houden wat je deelt: de graph is gebaseerd op resourceverwijzingen. Zie hem dus niet als een compleet architectuurdiagram of als een verslag van interacties tijdens runtime. Hij geeft een afgebakend beeld van de resources en hun relaties, niet van alles wat er in je applicatie gebeurt.

Gebruik je Aspire 17, dan is dit een laagdrempelige mogelijkheid om eens uit te proberen: exporteer de graph en kijk of hij past bij de context die je bij een PR wilt meegeven. Geen diagram-redacteur nodig — alleen een plek voor de Mermaid-tekst.