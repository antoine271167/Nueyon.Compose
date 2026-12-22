# Van Aspire-resourcegraph naar een diagram in je pull request

**Een architectuurplaatje maken hoeft niet te betekenen dat je eerst zelf blokjes en pijlen tekent. Aspire 17 kan de resourcegraph van een draaiende AppHost exporteren als Mermaid-tekst — klaar om in een pull-requestbeschrijving te zetten.**

Een Aspire-app bestaat uit resources die met elkaar verbonden zijn. Denk aan de onderdelen van je applicatie en de relaties ertussen. Die resourcegraph geeft dus een overzicht van hoe de resources binnen de AppHost zich tot elkaar verhouden. Dat kan handig zijn wanneer je in een pull request wilt laten zien hoe een wijziging in die opzet past.

Met deze opdracht exporteer je de graph als Mermaid:

```bash
aspire describe --format mermaid
```

De uitvoer is tekst in Mermaid-formaat, een manier om diagrammen te beschrijven. Kopieer die tekst naar de beschrijving van je pull request en zet hem in een code fence met het label `mermaid`:

````markdown
```mermaid
<!-- plak hier de uitvoer van aspire describe -->
```
````

GitHub rendert Mermaid in zo’n codeblok als diagram. Zo kun je de resourcegraph delen op de plek waar collega’s de wijziging bespreken, zonder dat je de diagramtekst eerst zelf hoeft om te zetten in een afbeelding.

Dat maakt de uitvoer een praktisch deelbaar overzicht, geen compleet verslag van wat je applicatie tijdens runtime doet. De graph beschrijft relaties tussen resources; het is geen trace van alle calls die tussen onderdelen plaatsvinden. Zie het diagram daarom als context bij je wijziging, niet als bewijs dat iedere vraag over de werking van de applicatie ermee beantwoord is.

Voor teams die hun Aspire-opzet in pull requests willen bespreken, is dit een kleine maar bruikbare stap: één CLI-opdracht levert tekst op die GitHub als diagram kan tonen. Probeer het eens bij een wijziging waarbij de relaties tussen resources relevant zijn — en kijk of dat overzicht precies de context geeft die je wilt delen.