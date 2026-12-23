# Van draaiende AppHost naar Mermaid-diagram in je pull request

**Een resourcegrafiek is handig om te delen, maar vaak net onhandig om uit te leggen. Aspire 17 heeft daar een kleine, praktische oplossing voor: exporteer de grafiek als Mermaid-tekst en zet die in je pull request. GitHub maakt er een diagram van.**

Een AppHost beschrijft resources en hun onderlinge relaties. Als je wilt laten zien hoe die onderdelen zich tot elkaar verhouden, kun je met Aspire 17 de resourcegrafiek van een draaiende AppHost exporteren:

```sh
aspire describe --format mermaid
```

De uitvoer is Mermaid-tekst. Plak die in de beschrijving van je pull request, tussen een code fence met het label `mermaid`:

````markdown
```mermaid
[plak hier de uitvoer van aspire describe]
```
````

GitHub rendert de inhoud van zo’n codeblok als diagram. Zo staat de weergave van de resource-relaties direct bij de wijziging waarover je wilt vertellen, in plaats van alleen als losse tekst.

Dat kan bijvoorbeeld van pas komen wanneer een pull request raakt aan de opzet van resources in je AppHost. De diagramweergave geeft lezers een visuele manier om de relaties te bekijken. Dat betekent niet automatisch dat iedere vraag van een reviewer ermee beantwoord is; het is vooral een gedeelde weergave van de resourcegrafiek.

Die afbakening is belangrijk: dit is geen trace van alle calls die tijdens runtime plaatsvinden. Aspire exporteert de resource-relaties van de draaiende AppHost, geen volledig verslag van het gedrag van je applicatie.

De workflow is eenvoudig: laat de AppHost draaien, voer `aspire describe --format mermaid` uit en neem de uitvoer op in de pull-requestbeschrijving. Geen apart diagram tekenen of afbeeldingsbestand toevoegen; gewoon tekst die GitHub als Mermaid herkent. Heb je een wijziging waarbij de resource-relaties relevant zijn, dan is dit een laagdrempelige manier om ze mee te delen.