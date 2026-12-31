# Participant feedback
Status: awaiting blind participant review. No feedback or verdict recorded.

## Topic 01 - IDecisionClient

### Verbatim participant feedback

**Artikel 1**

- Pakkende titel, erg goed
- Levendig geschreven
- "antwoordruimte" zouden de meeste mensen niet gebruiken denk ik, liever zoiets als "met vooraf bepaalde opties"
- vraagvormen => soorten vragen
- "Behandel zulke waarschijnlijkheden wel als modeluitvoer, niet als bewijs dat de uitkomst voor jouw toepassing gekalibreerd of nauwkeurig is." => deze zin heeft hier niets te zoeken, onnodig voorbehoud
- "Het supportticketvoorbeeld laat zien hoe je de API kunt gebruiken, maar is geen validatie van de resultaten." => onnodig voorbehoud
- is een gedeelde .NET-abstractie => gedeelde mag weg, gewoon "is een .NET-abstractie" is voldoende
- "de interface zelf is dus geen zelfstandig beslissysteem" => open deur
- afgebakende modelvragen => gesloten vragen

Het artikel was sterk aan het begin maar wordt steeds minder goed. De schrijfstijl is levendig en prettig. Veel onnodig voorbehoud en onnatuurlijk taalgebruik, vooral aan het eind. Ik zou dit niet publiceren zonder het goed te reviewen en aan te passen.

**Artikel 2**

- **een gedeelde interface**  => 'gedeeld' is overbodig
- Niet omdat het model daarmee automatisch gelijk heeft, maar omdat je vooraf bepaalt wát voor antwoord je vraagt. => overduidelijk AI taalgebruik
- Schrijfstijl wat saaier dan Artikel 1 maar ook minder fouten
- Ik denk dat ik Artikel 1 fijner vindt om te lezen maar er zitten teveel fouten in dus daarom lever Artikel 2, hoewel daar ook fouten in zitten

### Interpretation

Article 2 preferred overall because it contains fewer errors, despite Article 1 being more enjoyable and lively with an excellent title. Article 1 explicitly not publishable without thorough review and editing. Article 2 contains errors; no explicit as-is publication judgment, source-reference or example assessment. Recurring natural terminology, obvious caveats, formulaic contrast and declining second-half quality. Distinguish prose enjoyment from editorial burden. Keep the condition mapping undisclosed.


### Additional participant feedback, 2026-12-31 (Topic 01 again)

**Over Artikel 1**

- goede titel
- antwoordruimte -> zou ik zelf anders formuleren
- vraagvormen -> zou ik zelf 'soorten vragen' noemen
- Ik zie dit soort tekst ook in eerdere artikelen voorbij komen en al heel vaak feedback op gegeven: "Behandel zulke waarschijnlijkheden wel als modeluitvoer, niet als bewijs dat de uitkomst voor jouw toepassing gekalibreerd of nauwkeurig is. Het supportticketvoorbeeld laat zien hoe je de API kunt gebruiken, maar is geen validatie van de resultaten.". Dit is echt overbodig voorbehoud, in elk geval in de context van een artikel.
- gedeelde .NET abstractie -> 'gedeelde' is niet relevant binnen dit artikel
- de interface zelf is dus geen zelfstandig beslissysteem -> open deur, dat weet iedere .NET developer
- afgebakende modelvragen -> ik zou het 'gesloten' noemen
- Prettig leesbaar geschreven artikel. Ik zou dit na een aantal aanpassingen publiceren. Wel jammer dat ik steeds issues terugzie waar ik al meerdere malen feedback op gegeven heb.

**Over Artikel 2**

- **Geen model op zichzelf, en zeker geen autonome collega die beslissingen voor je neemt.**  -> overbodige tekst
- afgebakende vraag -> ik zou zeggen, 'gesloten vraag'
- Niet omdat het model daarmee automatisch gelijk heeft -> begrijp niet zo goed wat deze zin toevoegt, lijkt overbodig.
- Een gepubliceerd voorbeeld -> niet nodig om te vermelden dat het gepubliceerd is, overbodige informatie. Misschien beter om te zeggen dat het om een voorbeeld van Microsoft gaat.
- Wel blijft de kans een modeluitkomst; het voorbeeld is geen validatie dat die kans gekalibreerd is of dat de classificatie in jouw toepassing nauwkeurig zal zijn. Dat moet je niet aflezen uit een demo. -> Deze zin wil ik niet in het artikel zien. Iets vergelijkbaars staat ook in Artikel 1, dit soort voorbehoud is overbodig.
- — -> dit soort koppeltekens gebruik ik nooit, had ik ook al eerder feedback op gegeven

### Interpretation of additional feedback

This refers to IDecisionClient again, not the Aspire/Mermaid pair. Article 1 explicitly publishable after a number of edits, not unchanged. Reiterates recurring caveats, unnatural terminology, redundant qualifiers and open doors; frustration over repeated feedback not being reflected. Article 2 additionally criticized for unnecessary attribution adjective, AI phrasing, redundant caveats and em dash. No new explicit comparative preference or publication judgment for Article 2; retain previous judgment separately. The suggested Microsoft attribution needs factual verification against original sample evidence before using it. Topic 02 remains pending.


## Topic 02 - Aspire and Mermaid

### Verbatim participant feedback

Over Artikel 1

- kaart -> ik gebruik liever 'map', had ik ook al eerder feedback over gegeven
- Verder goed artikel, leest prettig. Ik zou het met een kleine aanpassing publiceren.

Over Artikel 2

- Ik zie in artikel 2 geen fouten staan en het is ook goed genoeg om gepubliceerd te worden. Beide artikelen zijn goed en (bijna) publiceerbaar. Ik denk dat artikel 1 mijn voorkeur heeft. Klinkt iets menselijker maar de verschillen zijn klein.

### Interpretation

Article 1 slightly preferred for more human-sounding prose, publishable after one minor terminology correction (kaart -> map, recurring feedback). Article 2 explicitly publication-ready with no errors identified. Both good and (almost) publishable. No additional claims about examples or links inferred. Mapping remains undisclosed.


## Topic 05 - FakeTimeProvider

### Verbatim participant feedback

Over Artikel 1

- de test hoeft die vijf minuten niet echt te wachten. -> het is 'af te wachten'
- klein patroon -> ik zou hier 'pattern' gebruiken, de engelse term is gangbaarder binne de dev wereld
- Goed artikel, leest fijn. Ik zou dit met een paar kleine aanpassingen publiceren.

Over Artikel 2

- Ik zie geen fouten en het is een prima artikel. Ik denk dat Artikel 1 fijner leesbaar is. Die heeft mijn voorkeur.

### Interpretation

Article 1 preferred for more enjoyable reading; publishable after minor terminology and idiom corrections. Article 2 judged good with no identified errors, but no explicit publication-as-is statement. English pattern preferred to literal Dutch term in this context, recurring natural developer vocabulary concern. No specific source or example judgment inferred. Mapping remains undisclosed.


## Topic 06 - ValidateOnStart

### Verbatim participant feedback

Over Artikel 1

- Fijn geschreven en goed leesbaar
- Ik zie geen fouten of vreemd taalgebruik
- Nuttig onderwerp, ik heb hier daarwerkelijk wat van geleerd dus een nuttig artikel.
- Ik zou dit waarschijnlijk ongewijzigd publiceren.

Over Artikel 2

- Die laatste methode maakt dus niet zelf regels aan en controleert ook niet op elke denkbare fout in je applicatie. -> beetje een open deur, iedere ontwikkelaar weet dat wel
- Ook fijn geschreven en goed leesbaar.
- Ik zou dit met een kleine aanpassing publiceren.
- Ik heb geen sterke voorkeur, beide artikelen zijn erg goed en de verschillen zijn klein. Als ik dan toch een keuze zou moeten maken denk ik dat artikel 1 de voorkeur heeft maar nogmaals, een hele licht voorkeur.

### Interpretation

Both very good and readable. Article 1 receives a very slight preference and probable publication unchanged (qualified, not unequivocal approval); participant explicitly learned something useful. Article 2 publishable with a minor deletion of self-evident limitation. No new source or example judgment inferred. All four subject comparisons now complete; general feedback opportunity still pending before unblinding.


## General feedback after all four subject reviews

### Verbatim participant feedback

Wat mij opvalt, en dat hebben we al eerder benoemd, is dat het lijkt of eerdere feeddback niet verwerkt is. Ik zag bij artikelen die ik eerder gelezen had nog steeds onnodig voorbehoud en onnatuurlijke taal en woordkeuzen.

### Interpretation

The participant explicitly questions whether historical preferences have been applied. Recurrence of unnecessary caveats, unnatural language and vocabulary after repeated feedback is a central experiment finding, rather than a new preference. Distinguish instructions present in the frozen candidate from actual compliance in the output. Do not equate adding prompt rules with resolving the observed failure.

Review complete; conditions may now be unblinded.
