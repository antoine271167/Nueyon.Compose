# Experiment 27 · Editorial quality ceiling and writing architecture

## Executive summary

The holdout shows occasional high-quality short pieces from the same Narrative. The independent reference and Draft & Edit arms each missed all three minimum editorial gain thresholds. The comparison gives no basis to replace the production one-pass architecture.

| Condition | Valid / planned | Reviewed | Accepted / planned | Mean | Median | Development | Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 36/36 | 36 | 1/36 (2.8%) | 3.13 | 3.10 | 2.42 | 69.9 |
| B | 36/36 | 36 | 2/36 (5.6%) | 3.27 | 3.40 | 2.75 | 89.9 |
| C | 36/36 | 36 | 4/36 (11.1%) | 3.21 | 3.13 | 2.44 | 70.8 |

## Design and dataset

The 18 subjects were split into six development and twelve holdout subjects, for 36 and 108 planned Articles respectively. Production Compose A used the existing Article CLI. The model-authored reference B wrote independently from the same Narrative. C revised the paired A draft using that Narrative. All writing used the gpt-6-luna alias. A used the production provider path and B/C used Copilot, so provider defaults or invisible instruction layers can contribute to the contrast. [Protocol](protocol.md) · [Dataset](dataset-manifest.csv)

In development, A/B/C editorial acceptance was 0/12, 2/12, 2/12. All three returned 12 valid Articles. The development results called for no instruction refinement. The holdout lock records the original freeze hash and the pre-holdout snapshot. Development review completion and source adjudication were tracked separately.

## Baseline, reference and revision

| Contrast | Acceptance Δ pp | Quality Δ | Development Δ | 95% subject bootstrap intervals (acceptance pp / quality / development) | Subjects with positive mean quality difference |
| --- | --- | --- | --- | --- | --- |
| B−A | 2.8 | 0.14 | 0.33 | 0.00 to 8.33 / -0.01 to 0.28 / 0.03 to 0.58 | 9 |
| C−A | 8.3 | 0.07 | 0.03 | -5.56 to 22.22 / -0.06 to 0.20 / -0.14 to 0.19 | 8 |

2 of 12 subjects returned a reference with an accepted rating and a qualifying factual review. The reference benchmark estimates achievable performance under this writer and task. The exact-pair revision classifications were score improvement 10, neutral score 20, editorial regression 6, invalid or unreviewed 0. Two pairs combined a score gain of at least 0.30 with substantive editorial reorganization on operator read-through. [Reference analysis](reference-ceiling-analysis.md) · [Revision analysis](draft-edit-analysis.md)

## Paragraph development

| Condition | D0 | D1 | D2 | D3 | D2 share | Repeated paragraph share | Evidence developed | Evidence mentioned |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 1 | 8 | 60 | 0 | 87.0% | 4.3% | 69 | 57 |
| B | 4 | 11 | 44 | 15 | 59.5% | 40.5% | 46 | 74 |
| C | 1 | 7 | 54 | 7 | 78.3% | 7.2% | 51 | 84 |

## Factual fidelity and review coverage

| Condition | F0 | F1 | F2 candidate | Unresolved | Boundary deviations | Provisionally faithful Articles |
| --- | --- | --- | --- | --- | --- | --- |
| A | 224 | 5 | 0 | 2 | 5 | 30 |
| B | 185 | 20 | 1 | 17 | 25 | 18 |
| C | 217 | 7 | 0 | 6 | 4 | 29 |

| Condition | Editorial | Paragraph | Factual | Rating repeat | Mean absolute rating difference |
| --- | --- | --- | --- | --- | --- |
| A | 36 | 34 | 36 | 12 | 0.26 |
| B | 36 | 34 | 36 | 12 | 0.27 |
| C | 36 | 36 | 36 | 12 | 0.26 |

Source-grounded operator review confirmed A 0, B 1, C 0 holdout F2 claims. The confirmed B error attributed a change in public entertainment to Edison's later offer of recordings. No human expert participated. The model reviews can miss material claims and some exact-evidence checks failed. In repeated editorial review, acceptance differed for A 0/12, B 2/12, C 3/12. [Factual analysis](factual-fidelity-analysis.md) · [Source adjudication](source-adjudication.md)

## Length, suitability and operations

Average length and development differ by input richness. Reviewers could give a short Article high scores when its material warranted the scope. Cost estimates require provider usage and pricing, which were unavailable from the archived calls. [Input sufficiency](input-sufficiency-analysis.md) · [Operations](operational-cost.md)

## Hypotheses and architectural implications

H1: **Partially supported**. H2: **Not supported**. H3: **Partially supported**. Production implementation remains **NO-GO**. See the [root-cause analysis](root-cause-analysis.md) for what the study can distinguish and the proposed Experiment 28.

The same Narrative can support a stronger Article on individual subjects. The study falls short of a substantial, reliable gain across subjects. Draft & Edit did not materially improve average development and produced a lower share of D2 paragraphs. Its extra call increased mean effective latency from 3.46 to 10.55 seconds. Input sufficiency constrains some cases and the design leaves framing and model behavior open. The one-pass architecture remains an unproven cause.

Experiment 28 should isolate one supported reader-facing question using the same single-pass model and provider on identical Narrative bytes. That tests framing without substituting a new writer, adding evidence or paying for an editing call.
