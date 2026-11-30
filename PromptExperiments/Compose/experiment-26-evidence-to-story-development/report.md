# Experiment 26 · Compose evidence-to-story development

**NO-GO.** B did not produce the predefined editorial or paragraph-development gains and introduced material factual errors. Affected B Articles include three species substitutions, one scale error and one category change. B also returned one Article body as serialized JSON. The production prompts were not promoted.

## Design and dataset

A used the exact production Article prompt. B kept the same factual guardrails and replaced the general sentence check with a revision step pairing each paragraph’s concrete evidence with the exact distinction or relationship it develops. It then asks the writer to merge or remove repeated contributions. Experiment 24 already tested paragraph roles and private planning. The Experiment 26 contrast targets evidence-to-proposition revision and makes its predictions visible in D2, D0 and evidence use. [Candidate comparison](candidate-comparison.md)

Six development and twelve holdout subjects produced 24 and 72 Articles. Six holdouts were fresh subjects. Five historic holdouts tested prey identity, Webb overlap, EIA scale, sprint cadence and FAA categories. The same bytes fed both conditions for every subject. The verified source and Narrative inputs were frozen with reviewer instructions and thresholds. Only Narrative and format entered Compose. [Dataset](dataset-manifest.csv) · [Sources](source-provenance.md) · [Freeze](freeze.json)

## Development

All 24 outer Article envelopes passed. A/B editorial acceptances were 0/12 and 0/12. Overall means were 2.96 and 2.85. Mean D2 share was 63.9% and 83.3%. This warranted diagnostic holdout testing under the frozen rule, with no B refinement. Factual quote validation limited the interpretation of development safety.

## Holdout results

| Measure | A | B |
| --- | ---: | ---: |
| Editorial acceptance | 3/36 | 2/36 |
| Overall score | 3.12 | 3.14 |
| Development score | 2.50 | 2.58 |
| Ending | 2.22 | 2.31 |
| Readability | 3.92 | 3.78 |
| Focus | 3.78 | 3.78 |
| Mean words | 96.42 | 95.56 |
| D0 per Article | 0.06 | 0.19 |
| D1 per Article | 0.35 | 0.42 |
| D2 per Article | 1.84 | 1.90 |
| D3 per Article | 0.06 | 0.00 |
| Meaningfully developed spans | 1.65 | 1.42 |
| Mentioned spans | 2.35 | 2.61 |
| Omitted spans | 0.00 | 0.00 |
| D2 share | 75.8% | 71.1% |
| Evidence developed share | 42.6% | 37.7% |

Across paired subject means the editorial change was 0.02 (95% interval [-0.12, 0.15]), development 0.08 ([-0.14, 0.28]), and D2 share -0.04 ([-0.18, 0.11]). The length-matched sensitivity used 30 paired repetitions from 11 subjects. Similar word counts do not explain away the missed gates. [Editorial findings](editorial-analysis.md) · [Paragraph analysis](paragraph-analysis.md) · [Evidence use](evidence-use-analysis.md) · [Richness](richness-analysis.md)

## Fidelity and operations

The adjudicated counts are observed lower bounds, five material Compose-introduced discrepancies in each condition. D3 from the blind paragraph review captures a narrower set of relationship failures. Semantic substitutions can slip through independently of paragraph structure. The material errors fail the zero-B-F2 gate even if A also exhibits them. The 96 generations had no CLI runtime failures. Python B3 nested the Article inside a serialized JSON string and failed the reader-facing contract. [Factual fidelity](factual-fidelity-analysis.md) · [Operations](operational-cost.md)

## Limitations

The study isolates the Article prompt on a mix of archived and operator-authored reference handoffs. It does not estimate effects for all production Narratives. Source notes for some subjects paraphrase original evidence and closely resemble the Narrative. Several reviews failed strict verbatim checking and were preserved. Model-based reviews are independent sessions with the same model family. Targeted operator adjudication was condition-aware and does not provide complete factual clearance. Twelve subject clusters give limited power and the bootstrap intervals describe variability across this sample. Article word counts include titles and count the inner JSON failure as the delivered text.

## Decision and next experiment

Failed frozen gate fields are acceptance, editorial, development, acrossSubjects, editorialUncertainty, D2Uncertainty, D2, D0, distinct, evidenceUse, unsupported, factual, contract, invalid, complete. See the [decision record](decision.json) for the full check. There was no production promotion.

**Can Compose develop the same verified Narrative into a more engaging and substantial Article without introducing unsupported relationships?** The experiment does not establish that B can do so reliably. Both conditions show individual supported developments, but the frozen intervention fails the holdout gains and factual constraints.

**Most likely remaining bottleneck.** The current Article task gives limited direction on the reader-facing question to resolve and permits a short sequence of supported propositions to satisfy the deliverable. This is a plausible contributor, not a causal determination. Experiment 25 increased evidence coverage and use without improving Article quality. Here even richly structured inputs often produced similar chronologies and endings across prompts, and constrained cases often had only enough substance for a short piece. Those observations weaken the explanation that the writer simply needs more raw facts or a reminder to develop them.

Next, compare the current deliverable with a specified reader question and a fixed set of verified relationships that can answer it. Before changing the pipeline, establish an operator-written ceiling using exactly the same Narratives and the same blinded rubric. If operators can reliably create richer faithful Articles, test a fixed draft-and-edit architecture against the one-pass writer. If operators encounter the same ceiling, test a relationship-oriented handoff or a concise Article requirement in a separate experiment.
