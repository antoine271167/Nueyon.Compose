# Experiment 28 · Reader-question driven composition

## Executive summary

**Hypothesis not supported at the predefined standard.** Giving Compose a concrete reader question improved openings modestly (+0.278 points) but produced no average gain in substantive development or endings. Overall paired quality improved by +0.090 points, below the +0.30 gate. The treatment introduced one confirmed material chronology error. Decision **NO-GO** for production and **NO-GO** for further trials of this question-only treatment. The next controlled diagnostic should target the format-neutral handoff and determine when the evidence warrants a short explainer.

## Design, dataset and equivalence

Experiments 23–27 pointed to weaker Article development and endings, limited benefits of guidance and revision, and some headroom in independent reference writing. This study isolated one appended reader question on the production Article assignment. Both conditions used the same .NET CLI, OpenAI ChatClient, gpt-6-luna model, Article schema, system prompt and Narrative bytes. Each invocation was fresh. The runner verified every prompt byte against its expected A or B snapshot and used a shared fixture path per subject. The ledger records condition order and the matching fixture digest. [Prior evidence](prior-evidence.md) · [Frozen artifacts](freeze.json) · [Candidate comparison](candidate-comparison.md)

Two rich subjects validated the mechanism in development. Six other subjects provided the holdout, four rich and two constrained. The eight subjects include four new source-derived fixtures and four exact prior replays. All eight questions passed seven independent Narrative-only validation checks before generation. The dataset includes chronology, engineering, measurement, organizational policy and conceptual distinctions. Hubble is a chronology stress case because the handoff's presentation order can suggest the wrong sequence. [Dataset](dataset-manifest.csv) · [Source provenance](source-provenance.md) · [Question validation](questions/validation.json)

## Editorial result

| Measure | A production | B reader question |
|---|---:|---:|
| Valid holdout generations by schema | 24/24 | 24/24 |
| Editorial acceptance among valid reviews | 37.5% (9/24) | 54.5% (12/22) |
| Mean weighted quality | 3.577 | 3.664 |
| Opening | 3.208 | 3.500 |
| Development | 2.583 | 2.591 |
| Ending | 2.750 | 2.727 |
| Reader-question resolution | 4.917 | 5.000 |
| D0 / D1 / D2 / D3 paragraphs | 14 / 12 / 17 / 0 | 6 / 21 / 16 / 0 |
| Words per Article | 70.4 | 74.5 |

The subject-paired acceptance improvement was +16.7 percentage points. Four of six subjects improved on weighted quality. Readability and focus held. Mean development was flat in the paired comparison. The modest overall effect remained after a descriptive length adjustment (+0.101), but D2 per 100 words fell from 0.948 to 0.875. The frozen editorial gate failed. [Paired results and subject variability](editorial-analysis.md)

## Resolution, paragraphs and selection

All 48 holdout Articles clearly resolved the question by the diagnostic rubric, including all 24 A Articles. B's +0.083 resolution delta fell short of +0.50. Both conditions recorded zero generic openings and three redundant endings. B reduced repetition and had one fewer unrelated detail, while distinct supported propositions and D2 occurrences fell slightly. The shift from D0 to D1 suggests more efficient phrasing without more substantive development. [Question and paragraph analysis](question-effectiveness-analysis.md)

## Factual fidelity

The source-grounded audit confirmed zero material Compose-introduced errors in holdout A and one in B, a reversal of the order of Hubble's 1993 optical repairs. It found no material assumption added by a question and no corroborated increase in unsupported causal claims. A blinded F2 flag against A's Hubble headline was overturned against NASA's description. Six blinded factual reviews failed validation and one valid inventory was incomplete. Raw findings remain available, including unresolved flags. The operator audit addressed the prominent source-packet gaps, and full independent coverage was not achieved. The factual gate failed on both the added F2 and coverage. [Fidelity analysis](factual-fidelity-analysis.md)

## Rich versus constrained inputs

The question yielded a small paired quality gain in both strata (+0.08 rich and +0.11 constrained). The gains were concentrated in two of four rich subjects and both constrained cases. Rich-input D2 paragraphs dropped from 14 to 10. Constrained-input D2 paragraphs rose from three to six. The study offers no evidence of a particular advantage when the Narrative contains several supported relationships. [Stratified metrics](metrics.json)

## Operational integrity

All 56 scheduled calls were accounted for, with no CLI runtime or schema failures. Three schema-valid holdout deliverables contained nested JSON in the text (A two, B one). The treatment did not increase this failure. B median holdout latency increased 2.6%, within the frozen margin. Independent review recorded 224 calls plus one pre-freeze question-validation call. Final build passed with 303 discovered tests, and all repository changes are experiment artifacts. [Operational measurements](operational-cost.md) · [Archive audit](audit.json)

## Uncertainty and limitations

The six-subject paired bootstrap interval for quality was +0.011 to +0.165 and for development −0.250 to +0.250. The sample was purposive and independent repetitions were clustered by subject. Four Narratives were curated from primary sources for this test and four were prior references. Each Article received one editorial rating from a fresh same-family model session. Two B editorial responses had invalid score structure and remain missing in the primary estimate. Even assigning those two Articles the highest possible scores leaves the overall quality effect below the gate. The resolution rubric displayed a ceiling effect. Source packets contain paraphrases, so the operator consulted the original authorities and retained the raw review disagreements. This is a fixed-sample test of one question-placement strategy. [Uncertainty and sensitivity](editorial-analysis.md)

## Decision and next step

A reader question made openings somewhat more engaging in this sample. It did not make Articles more substantive or deliver a reliable editorial and factual gain together. It was technically feasible with the current architecture and an isolated CLI prompt override. Keep the production implementation as it is.

Test the upstream handoff next. Compare the same evidence in today's Narrative and a format-neutral representation of the supported relationships, limitations and endpoint. Use a short explainer as a reference deliverable for sparse cases. This separates what the writer is asked to accomplish from what the evidence can sustain. [Next diagnostic](root-cause-analysis.md) · [Decision](decision.json)
