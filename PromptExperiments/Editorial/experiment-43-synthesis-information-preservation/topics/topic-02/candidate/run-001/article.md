# Van Aspire-resourcegraph naar diagram in je pull request

**Wil je in een pull request laten zien hoe de resources in een Aspire-AppHost naar elkaar verwijzen? Aspire 17 kan die resourcegraph omzetten naar Mermaid-tekst, die GitHub als diagram weergeeft. Zo kun je de graph delen zonder hem zelf uit te tekenen.**

Een AppHost beschrijft resources en hun onderlinge verwijzingen. Dat overzicht kan nuttig zijn als je met collega’s praat over een wijziging: niet alleen *welke* onderdelen erbij komen, maar ook hoe ze in de graph aan elkaar gekoppeld zijn. Voor .NET- en DevOps-teams is dat een concreet stukje context om bij een voorstel te zetten.

In Aspire 17 kun je de resourcegraph van een draaiende AppHost opvragen met:

```bash
aspire describe --format mermaid
```

De opdracht levert Mermaid-tekst op. Die tekst kun je opslaan en in een pull request opnemen in een Markdown-codeblok met het label `mermaid`:

````markdown
```mermaid
[plak hier de Mermaid-uitvoer]
```
````

GitHub kan zo’n codeblok als diagram weergeven. De Mermaid-tekst is dus niet zelf een afbeelding, maar de beschrijving waarmee de weergave wordt gemaakt. Je hoeft de graph daarmee niet handmatig opnieuw te tekenen om hem in de pull request te delen.

Wel belangrijk: het diagram geeft de resourceverwijzingen in de AppHost-graph weer. Het is geen registratie van netwerkverkeer dat tijdens het draaien daadwerkelijk heeft plaatsgevonden. Zie het dus als een weergave van de relaties die de graph beschrijft, niet als runtime-trace.

Dat maakt de functie vooral interessant als je de AppHost-structuur wilt meenemen in een codevoorstel. De stap is bescheiden en duidelijk: vraag de Mermaid-uitvoer op, zet die in een gelabeld Markdown-codeblok en deel hem in de pull request. Als je al met Aspire werkt, is `aspire describe --format mermaid` een eenvoudige manier om die resourcegraph ook buiten de AppHost-weergave bespreekbaar te maken.