# Maak de resourcegraph van Aspire deelbaar met Mermaid

**Een resourcegraph is nuttiger wanneer je die ook makkelijk met anderen kunt delen. In Aspire 17 kun je de graph van een draaiende AppHost exporteren als Mermaid-tekst — bijvoorbeeld om de resulterende diagram in een pull request te delen.**

Bij een Aspire-app hoort een resourcegraph die is gekoppeld aan de AppHost. Die graph kun je nu met één opdracht als Mermaid-tekst laten weergeven:

```bash
aspire describe --format mermaid
```

De voorwaarde is dus dat de AppHost draait. De opdracht geeft Mermaid-tekst terug die de resourcegraph als diagram kan weergeven. Je hebt daarmee een concrete manier om die graph buiten de directe ontwikkelcontext te delen.

Een pull-requestbeschrijving is daarvoor een logische plek om te overwegen. Wie een wijziging bespreekt, kan de diagram toevoegen als visuele context bij de code. Zo zien reviewers niet alleen dát er een resourcegraph is, maar kunnen ze ook de gedeelde weergave erbij pakken. Dat is een mogelijkheid om informatie mee te geven, geen belofte dat de review daardoor sneller of beter wordt.

De scope is ook goed om scherp te houden: dit is een weergave van de resourcegraph, niet een complete kaart van alle runtime-aanroepen of van de volledige architectuur van je applicatie. De diagram kan dus nuttige context bieden zonder het hele verhaal te vervangen.

De drempel om het eens te proberen is laag: start je AppHost en voer `aspire describe --format mermaid` uit. Als je toch al een pull request voorbereidt, is dat een praktische plek om te bekijken of de diagram daar iets toevoegt. Een kleine opdracht, en een deelbare blik op de resources van je Aspire-app.