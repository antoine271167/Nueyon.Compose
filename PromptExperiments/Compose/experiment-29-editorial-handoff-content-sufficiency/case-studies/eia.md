# Narrative loses the quantities behind an accurate contrast

- **Source** “10.0 trillion kWh of renewable electricity production out of 30.7 trillion kWh” [Archived source](../../experiment-24-article-editorial-development/fixtures/eia/source.txt)
- **Synthesis** “42.4 out of 605.6 quadrillion Btu” [Archived synthesis](../../experiment-24-article-editorial-development/fixtures/eia/upstream.json)
- **Narrative** “het hangt af van wat je meet” [Archived narrative](../../experiment-24-article-editorial-development/fixtures/eia/narrative.json)
- **Article** “De percentages hebben dus betrekking op verschillende maatstaven.” [Archived article](../../experiment-24-article-editorial-development/outputs/holdout/eia-1-A/result.json)

Synthesis retains both denominators, their distinct units and the unavailable electricity-consumption share. Narrative retains the correct category and vintage but drops those quantities and the missing-data distinction. The Article repeats the useful 32% versus 7% clarification accurately. Compose could not build the denominator explanation under its evidence boundary. The frozen table supports a concise quantitative explanation. The historical numerical-scale risk is not an observed error in this A1.

Fresh review records [editorial](../reviews/article-editorial/eia-editorial.json) · [sufficiency](../reviews/content-sufficiency/eia-sufficiency.json) · [narrative](../reviews/narrative-usability/eia-narrative.json) · [audit](../reviews/source-fidelity/eia-audit.json)
