# Experiment 43 — Synthesis information preservation
## Decision: PARTIAL SUCCESS — no production promotion

All 48 comparative calls via production CLI/MAF succeeded (16 Synthesis, 16 Narrative, 16 Compose); model configured gpt-6-luna, no provider-returned model ID/token data. 16 original articles. Baseline remote 58213c4840ba64c64fb80a8f7d549898f4186ba0. Model runs independent, with fixed Research and downstream prompts. Four subject pairs rated by participant. Candidate retains meaningful information at Synthesis more reliably, but this usually does not translate into better articles because Narrative discards much of the gain. Candidate wins new held-out subject but loses all three established primary comparisons. No GO.

## Participant outcome
| Subject | Preferred | Candidate publication | Baseline publication |
|---|---|---|---|
| IDecisionClient | Baseline (slight) | minor edits | minor edits |
| Aspire/Mermaid | Baseline (slight) | minor edits | good; not explicit |
| C# file-based apps | Baseline | more work | preferred, imperfect; not explicit |
| C# 14 extension members | Candidate | unchanged | good; not explicit |

The four random draws coincidentally made article 1 the candidate throughout. No condition intentionally revealed during the review. Tool outputs may expose labels; therefore full blinding cannot be asserted.

## Research question answers
1. Does Synthesis discard relevant information? **Yes.** Baseline systematically omits practical examples, commands, prerequisites and citations that are present in Research, including exact C# JSON example description, .NET 10 prerequisite and D support-ticket sample. The candidate still omits JSON example and C# 14 prerequisite.
2. Does candidate preserve more effectively? **Yes, partially and repeatably.** Essential retained (A/P/G) 28/30 vs 23/30; useful 36/50 vs 22/50 in Synthesis. Original URL occurrences candidate 18, baseline 0.
3. Does Narrative retain extra information? **Only partly.** Essential 27/30 vs 23/30, useful 19/50 both. All links removed. Ticket example disappears, exact redirect disappears, one of two C# commands disappears. X example survives candidate 2/2 and baseline 1/2.
4. Does Compose use it effectively? **Sometimes.** Candidate X R1 shows code and is approved, and candidate C R2 includes command and version. But exact X code did not traverse Research, merely its description; Compose reconstructed it (verified valid; source bundle supports it). Compose cannot use unavailable links, and repetition 2 does not replicate the full X code. Useful article retention 19/50 candidate vs 20/50 baseline.
5. Are resulting articles genuinely better? **Not consistently.** Three established topics preferred baseline; one held-out candidate preferred and publishable unchanged. Candidate primary D/A publishable with minor amendments, C needs more work. Candidate Synthesis +33.6% whitespace words, article +9.1%; added information doesn't guarantee added reader value.
6. Next bottleneck: **Narrative information preservation** before further writer tuning. A one-factor Narrative experiment should retain specific source-grounded practical examples, relevant prerequisites, actionable commands and references without dictating format or writing style.

## GO criteria
- Meaningful upstream improvement: met.
- Relevant additional info survives Narrative: partly met (essential and some examples; useful aggregate no gain).
- Candidate equal/better at least 3/4: not met (1/4).
- Candidate preferred >=2: not met (1).
- Candidate publication-ready or minor edits >=3: met (D, A, X).
- Held-out improvement: met for primary and example retention, code not replicated.
- No material factual regression: no material regression detected; incomplete prerequisites recur; X example reconstructed rather than exactly passed through.
- No unresolved candidate performance implications: no parity or speed claim found; unnecessary caveats remain. Baseline C R2 wording awkward but not an assertion of measured parity.
- Consistency: partial; repeated informational retention gains but not uniformly downstream.
- Selective/no unnecessary verbosity: partial; more concise baselines preferred, candidate D excessively long; no general product overview.
- Architectural responsibilities: met, no format-specific additions, no contract changes.

## Recommendation
Keep candidate as experimental evidence, not production. Do not start experiment 44 or promote any prompt without approval. Reports and exact diff, item-level scoring, manifest, frozen inputs, original articles, user feedback, presentation mapping and regression receipts are retained. Results are small-sample, manually assessed; not statistically conclusive.

See information-preservation-analysis.md, factual-evaluation.md and editorial-evaluation.md for detail. The earlier Synthesis hypothesis is supported, while the article quality hypothesis is not established.


## Participant addendum — sources
After the blind review the participant explicitly identified missing source references as a deficiency shared by all reviewed articles, consistent with earlier editorial preferences. No model output contained original source URLs at Compose. This reinforces the PARTIAL SUCCESS decision and the priority of source traceability for the next experiment. The prior relative preferences and original publication assessments are kept intact; the general source-reference correction applies across the articles. No production prompt changes or promotion.
