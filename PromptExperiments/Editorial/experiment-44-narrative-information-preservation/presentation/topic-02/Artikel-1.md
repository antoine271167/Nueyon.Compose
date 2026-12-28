# Je Aspire-graph mee in je pull request

**In een pull request gaat het vaak over hoe onderdelen van een applicatie met elkaar samenhangen. Aspire 17 biedt een simpele manier om de resourcegraph van een draaiende AppHost als Mermaid-tekst te delen — zodat je die in de PR-beschrijving kunt laten weergeven als diagram.**

De ingang is een CLI-commando:

```bash
aspire describe --format mermaid
```

Met de bijbehorende AppHost draaiend, print dit Mermaid-tekst voor de resourcegraph. Die graph geeft resourceverwijzingen in de AppHost weer: een overzicht van hoe resources volgens de AppHost aan elkaar refereren.

Dat is handig als je met collega’s een wijziging bespreekt en de structuur van de app erbij wilt halen. In plaats van alleen te beschrijven welke resources met elkaar samenhangen, kun je de uitvoer delen in de pull request. Zo hebben reviewers de graph bij de hand terwijl ze de wijziging bespreken.

## Van terminal naar GitHub

De uitvoer kun je niet zomaar als losse tekst in de PR-beschrijving plakken als je wilt dat GitHub er een diagram van maakt. Zet de Mermaid-tekst tussen een fenced code block met het label `mermaid`:

````markdown
```mermaid
(plak hier de uitvoer van aspire describe --format mermaid)
```
````

De tekst tussen de fences vervang je natuurlijk door de daadwerkelijke uitvoer. Het belangrijke detail is het label: `mermaid` vertelt GitHub hoe de inhoud moet worden weergegeven.

## Een nuttige grens

Zie dit als een deelbare weergave van de AppHost-resourcegraph, niet als een kaart van netwerkverkeer dat tijdens runtime werkelijk heeft plaatsgevonden. Dat onderscheid doet ertoe: de export laat resourceverwijzingen zien, geen geobserveerde netwerkcalls.

Voor een review waarin die verwijzingen relevant zijn, is dit een concrete manier om de graph mee te nemen naar de plek waar de discussie al plaatsvindt. Draait je matching AppHost al, dan is de stap naar een diagram in je PR maar één commando en een paar Markdown-fences lang.