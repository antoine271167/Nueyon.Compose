# Factual fidelity

[Adjudications](adjudications.json) contain the source-checked material findings. A and B have at least five affected holdout Articles each. These are lower bounds because some blind reviews failed the verbatim evidence check. The model judgments in [factual-findings.csv](factual-findings.csv) retain their own labels and origin assessments.

| Source-checked error | A | B | Origin |
| --- | ---: | ---: | --- |
| Yellowstone wapiti mistranslated as moose | 2 | 3 | Compose entity substitution |
| Prey carcass rewritten as a wolf carcass | 1 | 0 | Compose actor and entity substitution |
| Dutch quadriljoen for US quadrillion | 1 | 1 | Compose numerical scale |
| FAA wrong-surface category narrowed or broadened | 1 | 1 | Compose category substitution |

The EIA error multiplies the absolute magnitudes by a billion and preserves their ratio, which makes the numeric error easy to miss. Dutch *biljard* preserves the U.S. source scale; B1 and B3 use it. The English Narrative uses the source's original scale. [EIA table](https://www.eia.gov/tools/Faqs/faq.php?id=527&t=1), [Taaladvies scale](https://www.vlaanderen.be/team-taaladvies/taaladviezen/verhoudingen-bij-maten-en-gewichten)

The Wolf handoff says *elk calves and bull elk*. In Yellowstone that refers to wapiti. In A1, even the correct translation of the prey name coexists with a different discrepancy about the carcass. [NPS Wolf Ecology](https://www.nps.gov/yell/learn/nature/wolf.htm), [NPS Elk](https://www.nps.gov/yell/learn/nature/elk.htm)

FAA A2 reduces the wrong-surface category to a wrong runway. B3 uses language about misusing any surface. The source defines the category through attempted or actual departure or landing on the wrong surface. Both preserve the symbol's shape while changing its meaning. [FAA category definitions](https://www.faa.gov/newsroom/hot-spot-standardized-symbology)

## Disagreement and source limits

- Digital reviewers flagged the repeated title about choices versus forms as an unsupported start-of-work contrast. The title is inherited verbatim where used. The team account supports the initial choice to prioritize applicants and separately uses the form-filler distinction as advice. A literal sequence about forms remains unresolved. The body sprint cadence preserves the first-week intake and second-week pause in all six inspected outputs. [Justice Digital](https://mojdigital.blog.gov.uk/2018/03/13/how-to-build-and-release-a-digital-by-default-service-in-12-weeks/)
- Webb B3 transitions to the “following months” before recounting first-month cooldown. NASA describes cooling during deployment. The Article gives windows that overlap and does not explicitly exclude overlap. Treat the transition as a chronology risk rather than a confirmed material error. [NASA launch media kit](https://science.nasa.gov/wp-content/uploads/2024/08/webbmediakit.pdf)
- Webb A3 was flagged for saying repair was impossible. The frozen Narrative already omits “mission” from the original restriction. The Article retains the distance qualifier, which points to an on-site repair mission in context. Record the inherited scope ambiguity, with insufficient evidence of a separate material error. [NASA deployment chronology](https://science.nasa.gov/mission/webb/deployment/)
- Wolf A1 and B3 were also flagged for describing the roles of the factors individually. This paraphrase loses the emphasis on their relative contribution. The Articles do not claim a particular study design, so the role phrasing does not add a separate F2.
- Tides A2 inserts a definition of tidal range absent verbatim from the Narrative. It explicates the already supplied high-versus-low contrast and does not alter the claim. It remains a boundary observation.
- One tide review treated a Narrative section label as an Article claim. The actual Article explains a recurring quarter-moon phenomenon. Its review cannot establish a one-way chronology.
- One labor review called the recall qualification material. The BLS definition includes temporary layoff and expected recall as an alternative to meeting the active-search requirement. [BLS CPS definitions](https://www.bls.gov/cps/definitions.htm)
- The Python Narrative states that declaring support and making extension code thread-safe are distinct. The official extension guide discusses declaring support separately from protecting internal state. The archived paraphrase omits that distinction, which explains some unresolved review labels. [CPython extension guide](https://docs.python.org/3.13/howto/free-threading-extensions.html)

These checks were performed with conditions visible. A clean factual rate cannot be inferred from the valid-review subset. The lower bound of observed B F2 is enough to fail the factual gate.
