# Experiment 32 · Developer Value & Actionable Evidence Preservation

**PARTIAL SUPPORT.** The holdout compared 32 paired draws across eight subjects. Discovery acceptance was 3.1% for A and 0.0% for B. Mean discovery changed by 0.21, curiosity by 0.08, and reader value by 0.28. Case B is the closest fit. Concrete details increased specificity more than curiosity. Test audience and angle selection with the handoff fixed.

## Design and source evidence

Four development and eight independent holdout announcements. 18 selected evidence units across the full dataset, three unchanged controls, and twelve independently validated V0 pairs. Source availability is historical. Each B addition is mapped to a frozen source location and inserted before the original constraints. All original Narrative content is retained; Compose receives the same production Article prompt in both arms. See the [dataset](dataset-manifest.csv), [evidence](evidence/developer-value-inventory.json) and [validation](validation/adjudications.json).

## Discovery and perceived reader value

| Measure | A | B | B − A | 95% subject bootstrap interval |
|---|---:|---:|---:|---|
| Full discovery acceptance | 3.1% | 0.0% | -3.1 pp | -9.4 pp to 0.0 pp |
| Editorial-only acceptance | 3.1% | 0.0% | -3.1 pp | -9.4 pp to 0.0 pp |
| Discovery quality | 3.09 | 3.30 | 0.21 | 0.01 to 0.46 |
| Discovery-rubric curiosity | 1.89 | 1.97 | 0.08 | -0.14 to 0.34 |
| Independent curiosity | 2.79 | 2.97 | 0.18 | 0.05 to 0.30 |
| Reader value | 3.35 | 3.63 | 0.28 | 0.04 to 0.55 |
| Concrete specificity | 2.75 | 3.22 | 0.47 | 0.09 to 0.91 |
| Exploration value | 2.19 | 2.56 | 0.38 | 0.16 to 0.63 |
| Readability | 4.33 | 4.31 | -0.02 | -0.29 to 0.31 |
| Word count | 67.34 | 92.27 | 24.93 | 12.65 to 38.02 |
| Generic hype | 0.0% | 0.0% | 0.0 pp | 0.0 pp to 0.0 pp |

Reviewed pairs contribute equally within each subject before subjects are averaged. The bootstrap resamples eight subject clusters. With eight subjects the intervals are descriptive and topic composition matters. Within-subject variability is in [discovery analysis](discovery-quality-analysis.md). Model scores do not estimate clicks, trials or actual engagement.

## Practical evidence and blind preference

A used 7 / 46 (15.2%) and B used 45 / 46 (97.8%) of rated units meaningfully. B won 27 comparisons, A won 4 and 0 tied. 27 B wins cited usefulness or earned curiosity. The [utilization analysis](actionable-evidence-analysis.md) identifies evidence types with observed value and the [subgroup analysis](subgroup-analysis.md) separates length and negative controls.

## Microsoft Agent Framework builder skills

The frozen baseline already required Agent Skills-compatible clients and retained the application SDK and credential caveats. B restored concrete tools, sessions, workflow and hosting guidance, the official two-language GitHub CLI route and pinning qualification, and the development-time scope. Commands were checked against the documentation only. Installer-specific client lists and the illustrated prompts were excluded. The meaningful-use counts for those three units, out of four planned draws per arm, were [["A",2,0,3],["B",4,4,4]]. Discovery changed by 0.55 and reader value by 0.87. The commands and concrete framework patterns were present in the manually prepared Synthesis and softened or omitted by Narrative. The pinning and development-time qualifications were absent from the Synthesis excerpt.

## Factual fidelity and upstream attribution

F2 counts A 0 and B 0. Compose-origin material cases A 0 and B 0. See the [exact factual ledger](factual-findings.csv) and [upstream trace](upstream-loss-analysis.md). No archived production Research output exists, so missing operator-Synthesis details have no production Research attribution.

## Operations, uncertainty and next decision

Development returned 24 valid Articles. Holdout returned 62 valid Articles from 64 attempts. Three controls test what the random variation looks like without added evidence. The length comparison is observational. Publication is excluded from scope. The [frozen gates](decision.json), [cost and reliability](operational-cost.md) and [root cause](root-cause-analysis.md) document the decision. Production stays at the recorded baseline. Read the [recommended next experiment](interpretation-notes.md) and [provenance limitations](provenance-verification.md).
