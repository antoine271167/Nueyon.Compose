# Van draaiende AppHost naar Mermaid in je pull request

**Een Aspire-resourcegraph hoeft niet in een los diagram te blijven hangen. Met Aspire 17 kun je de graph van een draaiende AppHost als Mermaid-tekst exporteren — en die tekst kan GitHub in een pull request als diagram weergeven.**

Als je met Aspire werkt, hoort bij een draaiende AppHost een resourcegraph. Aspire 17 biedt een CLI-commando om die graph op te vragen als Mermaid:

```bash
aspire describe --format mermaid
```

De uitvoer is tekst, geen screenshot. Dat maakt hem makkelijk te delen op plekken waar Mermaid wordt weergegeven. GitHub kan Mermaid renderen in pull requests, zolang je de tekst in een fenced code block met het label `mermaid` zet. Bijvoorbeeld:

````markdown
```mermaid
[uitvoer van aspire describe --format mermaid]
```
````

De tekst tussen vierkante haken is hier alleen een plaatsaanduiding: vervang die door de uitvoer van het commando. Zo kun je de resourcegraph opnemen in de beschrijving van een pull request, naast de toelichting op je wijziging.

Voor reviewers kan zo’n diagram een visuele ingang zijn om te zien welke resources bij de AppHost horen. Dat is een mogelijke toepassing van de export, geen garantie op een betere review of een snellere workflow. En de afbakening is belangrijk: dit is de resourcegraph van de AppHost, niet een weergave van runtime-netwerkverkeer of een compleet architectuuroverzicht.

Werk je met Aspire 17, dan is `aspire describe --format mermaid` een eenvoudige manier om die graph als deelbare tekst beschikbaar te maken. Het is een klein CLI-haakje met een concrete toepassing: plak de uitvoer in een Mermaid-blok en kijk of het diagram nuttige context geeft bij jouw pull request.