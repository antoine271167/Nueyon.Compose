# Experiment 44 — Narrative Information Preservation

## Samenvatting en besluit: PARTIAL SUCCESS
De kandidaat behoudt meer inhoud en bronverwijzingen en drie van vier blinde voorkeuren vallen op de kandidaat (D, Aspire, C; X baseline). Geen GO: slechts twee kandidaatartikelen aantoonbaar publiceerbaar met hooguit kleine aanpassingen, C vergt meerdere tekstcorrecties zonder expliciete publicatiegoedkeuring, X verliest op stijl. Onopgeloste upstream bron- en voorbeeldtekorten beperken publicatiegereedheid; defensieve prestatieformulering vraagt aandacht. Geen promotie.

## Prompt en architectuur
Narrative behoudt dezelfde centrale verhaalstructuur en krijgt een aparte compacte Supporting Material-sectie binnen bestaande string Content. System prompt vervangt twee reductie-instructies; user prompt verruimt selectie, voegt materiaal met originele bronnen toe, wijzigt eindvalidatie. Exacte diff en hashes bewaard. Productiecontract en mapper kunnen bronnen zonder wijziging doorgeven; 16/16 Narrative-outputs exact gelijk aan Compose-invoer. Huidige productietekst vroeg om slechts enkele punten, drie compacte bullets en weglaten van informatie die niet voor de centrale draad nodig was. Resultaten ondersteunen de promptverklaring boven architectuurbeperking op deze overgang. Upstream Research/Synthesis kan echter eerder materiaal verliezen.

## Inhoud en bronnen
| Metric/observatie | Baseline | Kandidaat |
|---|---:|---:|
| Essentieel, Narrative (A/P/G) | 27/28 | 28/28 |
| Essentieel, artikel | 27/28 | 28/28 |
| Nuttig, Narrative | 24/36 | 36/36 |
| Nuttig, artikel | 20/36 | 31/36 |
| Originele URL-identiteit per run, Narrative/Compose-invoer | 0/12 | 12/12 |
| Originele URL-identiteit per run, artikel | 0/12 | 12/12 |

Handmatige itemcodering, alleen beschikbare frozen informatie in noemer, geen directe vergelijking met E43-noemers. Exact volledig essentiële items in Narrative 14 vs 18 en artikel 13 vs 18. D ticketvoorbeeld en API-namen 2/2 kandidaat vs geen volledig origineel voorbeeld baseline. Aspire redirect 2/2 kandidaat, baseline 0/2; C commando 2/2 vs 1/2, SDK 2/2 beide. X kandidaat genereert in R1 bruikbare code (compilatie gecontroleerd), maar het oorspronkelijke codefragment ontbrak upstream: geen Narrative-retentiewinst voor die code. C/X originele bron-URL's ontbreken upstream; X SDK-vereiste ontbreekt ook.
## Jouw beoordeling
D kandidaat na twee schrappingen; Aspire kandidaat ongewijzigd publiceerbaar, liefst inline bronnen; C kandidaat levendiger maar zwak einde en meerdere correcties; X baseline met enkele aanpassingen, kandidaat documentatieachtig. De extra inhoud bereikt Compose en wordt grotendeels benut, zonder dat meer details automatisch een leuker artikel opleveren. Geen verzonnen ervaringen of gemeten prestatie-uitkomsten; C R2 negatieve prestatieformulering verdient aandacht. Kandidaat bewaart inhoud stabiel, variatie in stijl en code blijft. Narrative 54% meer woorden, artikelen 10% meer, gemeten whitespace-woorden. Geen statistisch harde conclusie.
## Gecombineerde feedback en volgende stap
Maak taal natuurlijk, behoud gangbare Engelse developer-termen, laat open deuren en onnodige kwalificaties weg, vermijd voorspelbare tegenstellingen en geforceerde metaforen, bewaak slot en tweede helft, gebruik gewoon koppelteken, plaats bronnen bij relevante claims. Interessant artikel boven documentatie. Lengte 2–3 min afgestemd op inhoud, niet een vaste hoeveelheid tekst. Zie register voor oorspronkelijke herhaalde observaties. Volgende stap: gecontroleerde upstream bron/evidence-compleetheid waar nodig, daarna geconsolideerde Compose-redactie op bevroren volledig onderbouwde invoer; vervolgens end-to-end validatie. Nog niet productiegeschikt.
## Uitvoering
32/32 werkelijke CLI/MAF modelcalls (16 Narrative, 16 Compose), 16 originele artikelen; gpt-6-luna geconfigureerd, provider-ID/tokengebruik niet gerapporteerd door CLI. Modelcalls niet herhaald na verbindingsverlies. Narratief 4147–8868 ms; Compose 8078–18899 ms. Preflight build geslaagd en 302 tests geslaagd; bekende CRLF/LF Research replay failure en Domain geen tests. Zie post-verificatie. Geïsoleerde checkout remote main b3545bbe8926e1f41d50e3bfb240387230c39972; lokale originele checkout ongemoeid. Codex-experimentworkspace niet schrijfbaar binnen sessiesandbox; prompt en log in artifactmap. Balanced blind review, neutrale presentatie, mogelijk condition-gelabelde tooloutputs zichtbaar; volledige blindering niet aantoonbaar.

## Algemene bronfeedback na de review
Antoine wil bij alle artikelen meer bronverwijzingen en deze liefst dicht bij het onderwerp in de tekst. Dit bevestigt dat 12/12 behoud van beschikbare bron-URL's een technische winst is, geen bewijs van volledige publicatiegereedheid. Beoordelingen en voorkeuren blijven ongewijzigd.
