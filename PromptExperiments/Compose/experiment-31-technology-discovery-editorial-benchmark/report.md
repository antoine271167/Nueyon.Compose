# Experiment 31 — Technology Discovery Editorial Benchmark

**NO-GO.** Model reviewers generally preferred the discovery assignment in a feed, while the two conditions passed discovery acceptance equally often. Full discovery acceptance changed by +0.0 percentage points against a +20 pp threshold. Weighted discovery quality changed by +0.10 against +0.30. Discovery-rubric curiosity changed by +0.07 against +0.40. One B headline also broadened the coding-agent compatibility scope. There is no production promotion.

| Measure | A | B | B − A |
|---|---:|---:|---:|
| Discovery acceptance | 7.1% | 7.1% | +0.0 pp |
| Editorial-only acceptance | 7.1% | 7.1% | +0.0 pp |
| Discovery quality | 3.25 | 3.35 | +0.10 |
| Discovery clarity | 4.07 | 4.14 | +0.07 |
| Audience relevance | 3.75 | 3.75 | +0.00 |
| Discovery rubric curiosity | 2.07 | 2.14 | +0.07 |
| Specificity | 2.93 | 3.11 | +0.18 |
| Readability | 4.32 | 4.39 | +0.07 |
| Exploration value | 2.50 | 2.79 | +0.29 |
| Independent curiosity | 2.86 | 3.06 | +0.19 |
| Reader value | 3.51 | 3.77 | +0.27 |
| Legacy Article quality | 3.36 | 3.60 | +0.24 |
| Legacy acceptance | 3.6% | 39.3% | +35.7 pp |
| Words | 70.89 | 86.64 | +15.75 |

A won 6, B won 20 and 2 tied. B won 76.9% of decisive pairs. Reviewers attributed 20 B wins to concrete usefulness, earned curiosity or both. Confirmed material factual errors were 0 for A and 1 for B. Additional reviewer-detected hype occurred in 0 A and 0 B outputs.

| Frozen decision gate | Result |
|---|---|
| discovery | Fail |
| preference | Pass |
| factual | Fail |
| operational | Pass |

## What the experiment isolates

Ten Microsoft announcements supplied ten independently checked production Narrative outputs. Manual source and angle preparation fed the production Narrative agent. The writing comparison used that same Narrative byte-for-byte in both arms. The CLI captured the Article body. The publication renderer appended the identical official source reference to both versions. Editorial and preference scores used only the body.

Development generated 9 A and 9 B Articles. No prompt refinement was made. Holdout generated 28 A and 28 B Articles. All phases shared the same OpenAI provider path and model alias. The rejected pre-provider launches were caused by override-directory validation and are available in preflight.

## Interpretation

B had higher weighted discovery scores on 4 of seven holdouts. The study observed a reader-value difference of +0.27 and a preference result that should be read alongside the absolute acceptance rates. Readability was 4.32 versus 4.39. B also improved legacy scores, so an effect specific to the new rubric is not established. The Arm64 B repetition 2 is a positive counterexample to using the legacy pass gate as the only publishing criterion. The short piece passed discovery and fidelity, failed legacy, and won its blinded pair. The seven subjects and repeated judgments from a single model family constrain generalization. These judgments estimate perceived developer interest. This experiment measured no clicks or behavioral engagement.

The Narrative for the required builder-skills anchor retained the central news and compatibility caveat but lost the supported install commands and named patterns for tools, sessions, workflows and hosting. The shared input limited the practical material available to both assignments. Source and handoff adequacy findings should inform the next study. A suitable follow-up would test source-backed retention of one concrete developer task and one verified next step, then compare discovery value against fixed Compose instructions and validate with developer readers.

## Audit trail

[Discovery quality](discovery-quality-analysis.md) · [Curiosity and reader value](curiosity-analysis.md) · [Blind preference](reader-preference-analysis.md) · [Legacy rubric](legacy-rubric-comparison.md) · [Factual fidelity](factual-fidelity-analysis.md) · [Sufficiency](content-sufficiency-analysis.md) · [Subgroups](subgroup-analysis.md) · [Operational cost](operational-cost.md) · [Verification](verification.json)
