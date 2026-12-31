# Experiment 47 — eindrapport
**Besluit: PARTIAL SUCCESS. Niet promoveren naar productie.**

## Samenvatting
Acht exacte E46-kandidaatartikelen, twee per onderwerp, zijn elk één keer onafhankelijk geredigeerd met GPT-6 Luna via de bestaande MAF OpenAiAgentFactory. Geen upstream calls, geen regeneratie en geen wijzigingen aan productieprompts. Variant A is letterlijk het oorspronkelijke artikel; variant B is exact de modeluitvoer van de editor. Vier eerste herhalingen zijn gebalanceerd gerandomiseerd voor de blinde review, de andere vier zijn alleen analytisch beoordeeld. De deelnemer kende de oorspronkelijke E46-artikelen mogelijk nog; volledige blindering is dus niet gegarandeerd.

## Resultaat van de review
| Onderwerp | Artikel 1 | Artikel 2 | Voorkeur | Ongewijzigd publiceerbaar |
|---|---|---|---|---|
| IDecisionClient | Origineel | Editor | Editor | Geen; beide na aanpassingen |
| Aspire en Mermaid | Editor | Origineel | Editor (heel lichte voorkeur) | Editor; origineel goed zonder gevonden fouten, niet expliciet als-is goedgekeurd |
| FakeTimeProvider | Editor | Origineel | Origineel | Beide |
| ValidateOnStart | Origineel | Editor | Origineel, informatiever | Beide |

Editor 2/4 voorkeur; origineel 2/4. Editor 3/4 expliciet publicatieklaar; origineel 2/4. Geen afwijzingen. Antoine: “De kwaliteit lijkt aanzienlijk beter.” Dit is een positieve indruk van de hele review, niet bewijs dat alleen de editor de oorzaak is. E46 en E47 bevatten dezelfde oorspronkelijke concepten; de groep is klein en eerder gezien. E46 had bovendien E42 als vergelijkingsconditie, E47 vergelijkt alleen E46 met eigen revisies.

## Prompt en kalibratie
Exacte bevroren prompt: editor-prompt.md; SHA-256 7C25C3BD1887F2C1AE6C7F365E5A3BFC04447F528AD2323219EF427E42CE57F5. De editor is een Nederlandstalige ervaren developer/redacteur met minimale noodzakelijke revisie, natuurlijke taal, consistente spanningsboog, relevante bronlinks en zorgvuldig feitelijk begrensde claims. Het profiel en veertien representatieve kalibratievoorbeelden zijn vooraf bevroren. Alleen historische feedback vóór de E46-review is gebruikt. E46 specifieke targetfeedback is pas na de uitvoering geanalyseerd. Dezelfde onderwerpen kwamen eerder voor; geen unseen-topic evaluatie. Exacte instructies, input, uitvoer, metadata en diff per artikel zijn opgeslagen.

## Redactionele bevindingen
- D: antwoordruimte en vraagvormen gecorrigeerd; in R2 ook restitutie en abstraction. Toch blijven de ongewenste kans-/validatiedisclaimers in beide herhalingen, ook na expliciete instructie. Gedeelde, afgebakende, zelfstandig beslissysteem en MEAI001 blijven deels staan. Voor D-R1 werden twee terugkerende woordkeuzes opgelost, twee overbodige voorbehoudszinnen en de open deur niet; gedeelde en de onverklaarde diagnosecode bleven eveneens. De diagnosecode is nieuw expliciet gemeld, maar niet nieuw toegevoegd door de editor.
- A: herhaling van Markdown-uitleg gereduceerd; de compacte variant won zeer licht. R2: relevante GitHub-link toegevoegd. 
- T: opening nauwkeuriger gescopeerd (“wachttijd”); code en voorwaarde intact. Origineel won, beide publiceerbaar. R2: gerichte bronlinks en cleanup verbeterd.
- V: defensieve uitleg over alle mogelijke fouten verwijderd, maar de R1-revisie is zo compact dat de deelnemer het origineel informatiever vindt. R2 behoudt de registratie-uitleg beter. 
- Schrijfstijl: geen nieuwe auteurservaring verzonnen. Sommige onnodige tegenstellingen en repetities verdwenen; in D-R2 gaat een expliciete persoonlijke “voor mij”-stem verloren. Geen harde verbetering van persoonlijke toon over alle onderwerpen.
- Bronkwaliteit: 26 → 30 linkvoorkomens; geen unieke oorspronkelijke URL verloren, geen onbekende URL toegevoegd. Alle 16 intro's vet met lege regel, geen em dashes.
- Lengte: gemiddeld 349,25 → 287,25 woorden (-17,75%); alle acht korter. Dit bevestigt dat de editor comprimeert, maar korter is niet altijd beter. In V-R1 315 → 210 woorden (-33,3%); daar gaf Antoine juist de voorkeur aan het informatievere origineel.
- Exacte diffclassificaties staan in revision-change-analysis.md; objectieve metingen in revision-metrics.csv. Beide zijn complementair; wijzigingen in tekst zijn geen bewijs van kwaliteitswinst.

## Factual integrity en consistentie
Geen materiële feitelijke regressie geïdentificeerd op basis van bevroren bronbundels, Narrative en codevalidatie. Alle acht codevergelijkingen gelijk (D geen blocks, A/T/V ongewijzigd); vier timerfragmenten gevalideerd en vier gelijke ValidateOnStart-fragmenten gevalideerd via een expliciet gescheiden harnas. De relevante voorwaarden blijven in de tekst: experimentele decision-API, draaiende AppHost, geïnjecteerde TimeProvider, geregistreerde options-validatie. Geen gefabriceerde bronnen, ervaringen of gemeten claims. De diepere fout is vooral redactioneel: de waarschuwing “maak geen onbewezen claim” wordt in D nog steeds letterlijk tot gepubliceerd voorbehoud vertaald. R2 toont verbeteringen buiten één artikel, maar niet consistent voor elk probleem; geen deelnemerbeoordeling voor R2.

## GO-criteria
- Voorkeur ≥3/4: **niet gehaald**, 2/4.
- ≥2 editorartikelen expliciet ongewijzigd publiceerbaar: **gehaald**, 3/4.
- Geen editorartikel afgewezen wegens toegevoegde fouten: gehaald. Sterke originelen T/V blijven goed (beide versies publiceerbaar) maar worden niet geprefereerd na revisie.
- Taal en overbodige uitleg: gedeeltelijk verbeterd; IDecisionClient-problemen blijven ondanks kalibratie.
- Persoonlijke stem, leesplezier, conclusies en voorbeeldkwaliteit: voorwaardelijk behouden; niet systematisch verbeterd; V te compact.
- Factual integrity: geen materiële regressie geïdentificeerd.
- R2: betekenisvolle maar variabele verbetering; geen universele consistentie.
Daarom PARTIAL SUCCESS, niet GO. Geen architectuurpromotie.

## Vragen uit de opdracht
1. Kan de editor zelfstandig terugkerende problemen vinden? Gedeeltelijk: terminologie, repetitie en sommige overduidelijke beperkingen wel, terugkerende D-waarschuwingen onvoldoende.
2. Levert revisie echt betere artikelen? Soms, 2/4 voorkeur; geen consistent voordeel.
3. Natuurlijk Nederlands? Meetbare lokale verbeteringen, niet consequent.
4. Overbodig voorbehoud? In V/A en enkele andere passages gereduceerd, in het lastigste geval D niet.
5. Herkenbaar AI-taalgebruik? Meerdere contrasten verdwenen, geen garantie op menselijke stem; primaire feedback niet op dit punt voor ieder artikel.
6. Auteurspersoonlijkheid behouden? Grotendeels, in D-R2 wat expliciete stem verloren.
7. Goede artikelen behouden? T/V blijven publiceerbaar; voorkeur voor origineel laat zien dat editor soms te veel verandert.
8. Minder handmatig werk? Eén extra expliciete as-is goedkeuring, D nog handwerk. Geen gemeten menselijke redactietijd; winst dus beperkt bewezen.
9. Extra call gerechtvaardigd? Nog niet voor alle artikelen. Gemiddeld 14,256 seconden en 36.797 totale tokens voor acht revisies; geen betrouwbare prijs, geen kostenbedrag verzonnen.
10. Toekomstige workflow? Onderzoek selectieve redactie, geen verplichte productie-editor.
11. Voor end-to-end? Vergelijk E42, E46 en vaste selectieve revisie op nieuwe onafhankelijke onderwerpen; toets feit, leesplezier, nuttige detail en echte handmatige editlast. Geen E48 gestart.

## Operationeel en oplevering
Build en regressieresultaten apart in preflight-/post-build en testlogs. Eén baseline LF/CRLF-testfout, geen productiewijziging. Acht succesvolle editorcalls, geen runner-retries, exacte inputs en outputhashes gecontroleerd. De oorspronkelijke lokale checkout was achter en had niet-getrackte oudere experimenten; die is ongemoeid gelaten. De geïsoleerde checkout is C:\workspace\e47. De externe Codex-map was niet beschrijfbaar; prompt en log in experimentmap bewaard. De commit bevat alleen Experiment 47. Remote-verificatie wordt na de commit uitgevoerd en in de gebruikersreactie gemeld.
