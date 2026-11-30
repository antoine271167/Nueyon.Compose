# Experiment 30 — Format-Neutral Relationship Handoff

## Executive summary

**NO-GO.** The holdout used 64 independent CLI calls. 61 delivered readable Article prose. A accepted 6/30 and B accepted 9/31. The paired development difference was +0.02, with improvement on 2/8 subjects. The paired U2 difference was -8.5 pp, against the +20 pp requirement. Operator adjudication confirmed 0 A and 2 B material Compose errors. The tested handoff rewrite provides no basis to advance it to production. [Decision gates](decision.json)

## Hypothesis and design

The test asks whether making existing editorial relationships more explicit improves Article development. A and B have the same Narrative contract, substantive fact inventory, angle and endpoint. Both use the same production writer, prompts, model alias and Article output format. All 80 scheduled generations remain in the accounting. Development used 4 subjects and 16 calls. Holdout used 8 separate subjects and 64 calls. [Protocol](protocol.md) · [Prior findings](historical-context.md)

## Dataset and source evidence

The purposive dataset covers technical, quantitative, scientific and historical fixtures, with at least four constrained cases and five historical stress cases. Ten A Narratives preserve the archived production text exactly. Two common baselines were repaired before generating either arm, for Webb’s cooling overlap and Wolf’s prey identity. Digital uses a clean alternate production archive. The stress cases are explicit provenance exceptions and the findings do not establish average performance on live upstream Narratives. [Manifest](dataset-manifest.csv) · [Provenance](source-provenance.md)

## Equivalence, length and format neutrality

Final blinded semantic verdicts were E0 on 12/12, including 8/8 holdouts. Twelve pairs passed the format-neutrality screen. Holdout Narratives averaged 191.1 words in A and 195.5 words in B. Individual differences ranged from −1 to +15 with the same structural headings and endpoint roles. Original E1 drafts and exact quote corrections remain in the archive. The contrast is intentionally narrow. Several baseline sections already state a targeted relationship, so the treatment often changes local emphasis. [Equivalence](semantic-equivalence-analysis.md) · [Format neutrality](format-neutrality-analysis.md)

## Editorial quality, relationship utilization and paragraph development

| Holdout metric | A | B | Paired B−A | 95% subject bootstrap |
|---|---:|---:|---:|---:|
| Editorial acceptance | 20.0% | 29.0% | +6.3 pp | -6.25 to +21.88 pp |
| Weighted quality | 3.33 | 3.40 | +0.05 | -0.05 to +0.15 |
| Development | 2.63 | 2.68 | +0.02 | -0.08 to +0.13 |
| Opening | 3.10 | 3.29 | +0.16 | 0.00 to +0.31 |
| Ending | 2.53 | 2.58 | +0.02 | -0.12 to +0.16 |
| Readability / flow | 4.10 | 4.10 | 0.00 | -0.09 to +0.09 |
| Focus / coherence | 4.33 | 4.39 | +0.03 | -0.22 to +0.31 |
| Natural language / voice | 3.30 | 3.35 | +0.04 | -0.18 to +0.24 |
| Article words | 96.70 | 92.29 | -4.39 | -9.23 to +0.28 |
| U2 share | 81.8% | 73.4% | -8.5 pp | -13.10 to -3.46 pp |
| D2 share | 68.9% | 68.3% | -1.4 pp | -13.19 to +10.42 pp |
| Distinct supported propositions | 2.63 | 2.27 | -0.35 | -1.04 to +0.25 |

The predeclared minimum gains were +0.40 development and +15 pp acceptance, with improvement on six holdout subjects, readability and focus each within 0.10, and +20 pp U2 utilization. The detailed evidence separates Article-level scores, paragraph-level developments and relation-level ratings. [Editorial and paragraph analysis](editorial-analysis.md) · [Relationship analysis](relationship-analysis.md)

## Factual fidelity

No material semantic difference was established in the verified B handoffs. FAA produced an incorrect two-shape headline in two B Articles. The source defines three shapes grouped in two categories, and the Narratives preserve the mapping. The repeated errors were introduced in Compose, with correct descriptions still present in the body. The observed condition difference is a safety gate failure. It does not establish that the wording change generally causes this error. [Factual analysis](factual-fidelity-analysis.md)

## Subgroups

| Subset | Subjects | Acceptance B−A | Development B−A | U2 B−A | D2 B−A |
|---|---:|---:|---:|---:|---:|
| constrained | 5 | +10.0 pp | +0.08 | -10.5 pp | -2.2 pp |
| rich | 3 | 0.0 pp | -0.08 | -5.1 pp | +0.0 pp |
| stress | 5 | +10.0 pp | +0.03 | -7.1 pp | -2.2 pp |

## Reliability and statistical uncertainty

All production CLI invocations exited successfully. Three nested JSON bodies failed the prose delivery check. Inference uses subjects as the independent unit. Eight purposively selected holdouts and same-model reviews yield limited precision and generalizability. There were 3 review excerpt validation issues after deterministic verification. The ledgers retain invalid reviews, missingness and operator source checks. An occasional permissive U2 rating and incomplete or paraphrased historical source artifacts remain review limitations. [Operations](operational-cost.md) · [Metrics](metrics.json)

## Decision and Experiment 31

Making existing relationships more explicit in this format-neutral handoff did not establish a credible improvement in substantive Article quality. The frozen editorial, relationship and factual criteria determine the decision.

Where Compose already develops the supported relationships yet outputs remain thin, the most likely limitation is a mismatch between the Article assignment and the number of distinct developments the evidence can sustain. Repetitive endings on richer material also leave Compose’s development and selection behavior as a competing explanation. Compare the current Article assignment with a concise explainer assignment in Experiment 31 using fixed verified handoffs, the same provider and model, and a predetermined content-sufficiency split. Judge reader value, distinct supported developments and source fidelity. The expected discriminator is whether the explainer helps primarily on constrained subjects or whether richer subjects remain underdeveloped in both assignments.
