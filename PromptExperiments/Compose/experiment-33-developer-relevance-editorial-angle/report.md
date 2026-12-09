# Experiment 33 · Developer Relevance & Editorial Angle Selection

**NO-GO.** The primary B/C comparison changed Discovery by -0.07, curiosity by 0.00 and relevance by 0.00. C won 10 and B won 11 decisive comparisons among eligible subjects. 3 of eight scheduled subjects met the positive quality direction, counting eligible subjects only. Failed checks: quality, curiosity, relevance, acceptance, positiveSubjects, specificity, preference, preferenceReasons, negativeControls.

| Arm | Valid | Editorial acceptance | Full acceptance | Discovery | Curiosity | Relevance | Specificity | Reader value | Exploration | Words | F2 | Unresolved delivered |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 32/32 | 6.3% | 6.3% | 3.09 | 1.94 | 3.53 | 2.72 | 3.34 | 2.28 | 69.69 | 0 | 0 |
| B | 31/32 | 6.3% | 6.3% | 3.34 | 2.03 | 3.65 | 3.29 | 3.59 | 2.55 | 89.16 | 0 | 0 |
| C | 30/32 | 3.1% | 3.1% | 3.28 | 2.03 | 3.63 | 3.17 | 3.63 | 2.53 | 89.80 | 0 | 0 |

## Method

Twelve archived subjects, four development and eight holdout. The held-out draws are fresh, and the subject pool is reused. An organizing question is the controlled intervention. The primary cohort contains 6 G0/E0 subjects. The two G1 holdout controls are also reported. All 12 pairs were adjudicated E0. See the [equivalence analysis](semantic-equivalence-analysis.md) for the distinction between review labels and final judgments.

## Contrasts

| Measure | A/B | B/C primary | B/C all | A/C |
| --- | --- | --- | --- | --- |
| quality | 0.25 [0.05, 0.48] | -0.07 [-0.22, 0.07] | -0.06 [-0.17, 0.05] | 0.19 [-0.04, 0.46] |
| curiosity | 0.09 [-0.13, 0.31] | 0.00 [-0.25, 0.25] | 0.00 [-0.19, 0.19] | 0.09 [0.00, 0.22] |
| relevance | 0.13 [-0.03, 0.28] | 0.00 [-0.13, 0.13] | -0.03 [-0.13, 0.06] | 0.09 [-0.13, 0.31] |
| specificity | 0.59 [0.34, 0.91] | -0.21 [-0.50, 0.13] | -0.13 [-0.38, 0.13] | 0.47 [0.06, 0.91] |
| readability | 0.13 [-0.22, 0.50] | -0.04 [-0.33, 0.25] | -0.06 [-0.28, 0.16] | 0.06 [-0.31, 0.41] |
| exploration | 0.28 [0.00, 0.59] | 0.00 [-0.21, 0.25] | -0.03 [-0.19, 0.16] | 0.25 [-0.06, 0.63] |
| readerValue | 0.26 [-0.01, 0.53] | -0.00 [-0.06, 0.06] | 0.02 [-0.04, 0.07] | 0.27 [-0.04, 0.57] |
| acceptance | 0.00 [-0.19, 0.19] | -0.04 [-0.25, 0.13] | -0.03 [-0.19, 0.09] | -0.03 [-0.09, 0.00] |
| editorial | 0.00 [-0.19, 0.19] | -0.04 [-0.25, 0.13] | -0.03 [-0.19, 0.09] | -0.03 [-0.09, 0.00] |
| words | 19.66 [6.94, 32.69] | -0.96 [-5.00, 3.00] | -1.72 [-5.06, 1.56] | 17.94 [6.63, 30.25] |

Deltas are second arm minus first arm, calculated from equally weighted subject means. The brackets are 95% subject bootstrap intervals. Acceptance deltas are proportions. Arm-level table scores summarize available reviews. Preference pairs match subject and repetition. Acceptance denominators are scheduled. This is a small controlled follow-up. Model judgments are the only judgments collected. The [blinded developer packet](human-review-packet.md) is available for future validation.

## Anchor

The anchor asks how to give Agent Skills-compatible coding agents framework-specific guidance. The B and C handoffs preserve the .NET and Python scope, guidance for patterns, tools, sessions, workflows and hosting, version pinning, development-time scope and the SDK and model credentials still needed by the application. The two GitHub CLI commands are authorized by both handoffs. The documented alternative skills CLI route stays in the source snapshot. Anchor discovery scores were A 3.13, B 3.90, C 3.75. Curiosity was A 2.00, B 2.50, C 2.00. B/C preference was C, C, C, C.

## Operational accounting

| Arm | Attempts | Invalid/missing Articles | Median CLI ms | Missing reviews (includes undelivered) |
| --- | --- | --- | --- | --- |
| A | 32 | 0 | 3629 | discovery 0, relevance 0, curiosity 0, reader-value 0, factual 0 |
| B | 32 | 1 | 3932 | discovery 1, relevance 1, curiosity 1, reader-value 1, factual 1 |
| C | 32 | 2 | 4053 | discovery 2, relevance 2, curiosity 2, reader-value 2, factual 2 |

## Interpretation

Case D best fits the primary contrast, with evidence of Case F by subject. B and C tied on mean discovery-rubric relevance and curiosity. Weighted discovery fell 0.07, and only three eligible subjects improved. The sensitivity comparison limited to the two raw-E0 primary subjects pulls in opposite directions. B already identifies a recognizable task in much of this pool, so putting the same task first may add little editorial information for Compose. The experiment isolates this organizing-question treatment. Other source-grounded angle selections remain untested.

The enrichment replication resembles Case B at the A/B level. Specificity rose 0.59 and B won 25 of 31 decisive paired reviews. Curiosity rose 0.09 and full acceptance stayed at 2/32. Case E also describes the absolute acceptance results for both enriched arms. These differences support examining announcement selection and the significance of the concrete capability before trying another generic writing intervention.

The builder-skills C Articles won all four preference pairs while averaging 0.15 lower discovery and 0.50 lower curiosity, with unchanged audience relevance. That subject shows a potential feed-preference effect without earned-curiosity gain. Arm64 favored B in all four pairings. Two C A2A Articles failed the prose contract, and B won both available pairs. The controls favored C in five of eight pairs, which further weakens a selective developer-angle explanation. These patterns are descriptive and come from a reused pool, a small number of subjects and model reviews.

Keep the production architecture as it is. A follow-up should select previously unseen announcements and have developers independently rate the novelty and significance of the supported opportunity before Compose. Compare source selection and genuinely distinct source-grounded Idea angles, with a predeclared human click-through or reading-preference measure and the production writer held fixed.

The production writer, prompts, contracts and runtime were shared across arms. No production changes were made. See [decision](decision.json), [subject analysis](subgroup-analysis.md), [factual fidelity](factual-fidelity-analysis.md) and [operational cost](operational-cost.md).
