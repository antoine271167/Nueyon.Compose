# Van Aspire-resourcegrafiek naar Mermaid in je pull request

**Een pull request beschrijft vaak codewijzigingen, maar hoe deel je in één oogopslag de relaties tussen resources van een draaiende Aspire-app? Aspire 17 heeft daar een eenvoudige route voor: exporteer de resourcegrafiek als Mermaid en plak de tekst in je PR.**

Een Aspire AppHost brengt resources en hun onderlinge relaties in kaart. Die grafiek kan handig zijn als je met collega’s bespreekt hoe een applicatie is opgebouwd. Alleen: een beschrijving in tekst is niet altijd de prettigste manier om verbanden te delen.

Daar komt deze CLI-optie van pas:

```sh
aspire describe --format mermaid
```

Met `--format mermaid` geeft `aspire describe` de resourcegrafiek van een **draaiende AppHost** als Mermaid-tekst. Die uitvoer kun je toevoegen aan de beschrijving van een pull request. Zet de tekst in een codeblok met het label `mermaid`, en GitHub rendert er een diagram van:

````markdown
```mermaid
[plak hier de Mermaid-uitvoer van aspire describe]
```
````

De tekst tussen de haken is natuurlijk een placeholder: vervang die door de daadwerkelijke uitvoer van het commando. Het handige aan dit kleine bruggetje is dat de uitvoer niet op je terminal hoeft te blijven staan. Je kunt de resource-relaties delen op de plek waar ontwikkelaars een wijziging bespreken.

Wel goed om de grafiek als resourcegrafiek te lezen: hij is geen trace van alle runtime-calls. En een diagram beantwoordt niet automatisch iedere vraag van een reviewer. Het geeft een visuele weergave van de resource-relaties; wat die betekenen voor een specifieke wijziging, blijft context om samen te bespreken.

Voor .NET- en Azure-teams die al met Aspire werken, is dit een laagdrempelige manier om die relaties in een PR mee te geven, zonder de uitvoer zelf eerst als diagram te hoeven uitschrijven. Het is een kleine ontdekking, maar wel een concrete: één CLI-commando levert Mermaid-tekst op die GitHub kan weergeven. Als je een draaiende AppHost hebt, is `aspire describe --format mermaid` een logische optie om eens uit te proberen.