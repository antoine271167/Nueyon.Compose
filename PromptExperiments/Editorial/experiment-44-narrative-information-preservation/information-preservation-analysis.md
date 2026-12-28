# Information preservation analysis

## Method
All 16 original pipelines read against the frozen inventory (44 original E43 item IDs). Manual coding A=accurate relative to original compound research item; P=partially retained; G=meaningfully generalized; O=omitted. A source label alone is partial for URL items; a generic hypothetical ticket is not the documented case. A/P/G count as retained. A fact merely named as de-emphasized is not fully retained. Negative boundaries need not appear in the final text to be respected; omission of those boundaries is not itself a factual error. Exact commands, examples and URL identities are separately analyzed. Every row is in information-trace.csv, including unavailable upstream items. Additions and subtle inaccuracies separately in factual-evaluation.md; no material distortions identified. Denominators include only original items actually available at least partially in the selected frozen Synthesis, repeated twice per condition. This is qualitative, hand-coded, not a statistically validated scale.

| Class | Stage | Baseline A/P/G/O | Candidate A/P/G/O |
|---|---|---:|---:|
| Essential (28 available) | Narrative | 14/13/0/1 | 18/10/0/0 |
| Essential | Compose input | 14/13/0/1 | 18/10/0/0 |
| Essential | Article | 13/14/0/1 | 18/10/0/0 |
| Useful (36 available) | Narrative | 4/20/0/12 | 12/24/0/0 |
| Useful | Compose input | 4/20/0/12 | 12/24/0/0 |
| Useful | Article | 4/15/1/16 | 9/22/0/5 |

Candidate preserves 36/36 useful items at least partially vs 24/36; 31/36 reach articles vs 20/36. Essential 28/28 vs 27/28, but exact original essential items 18 vs 14 in Narrative and 18 vs 13 in articles. Candidate does not recover the 2 essential or 14 useful item observations absent upstream. All 16 raw narrative contents equal the Compose input Content exactly; all 16 Narrative input hashes equal frozen input. No mapping loss observed. The complete 44-item trace records first omission/nonexact stage; a general ticket example in baseline D R2 is Compose-generated and not a recovered documented example.

## Practical retention
- D: both baseline Narratives omit GetDecisionAsync, exact typed API names, record relationship and documented ticket specifics; both candidates preserve these, and both articles use all of them. Baseline R2 generic ticket/category is not the original category/refund/urgency scenario. Exact original sample code never supplied.
- Aspire: baseline retains basic command, running prerequisite, fences and graph meaning both times; candidate adds exact original redirect syntax in both Narratives and equivalent lower-case command in both articles (source explicitly documents case-insensitivity). Directed references in candidate Narrative; articles simplify. No actual Mermaid topology supplied; all articles use placeholders, not invented topology.
- C: .NET 10 SDK prerequisite and compiled app retained 4/4; baseline loses plain command R2 whereas candidate retains both. Candidate R1 uses equivalent ./Tool.cs, R2 exact file.cs. Neither condition can recover JSON pretty-printer, input arguments or original links. Candidate retains labels in both Narratives; R2 uses labels in article. Repetitive explanation is an editorial weakness rather than evidence shortage at this stage alone.
- X: both variants retain named IsBlank/Trimmed grouping; both candidate Narratives preserve source labels, baseline drops labels. Candidate R1 Compose creates complete code and calls; R2 and both baselines give noncompilable placeholder code clearly described as illustrative. The original source-bundle code was absent in Synthesis; generated code is not an exact-source retention gain. Missing .NET 10 prerequisite cannot be recovered upstream. Participant prefers shorter baseline despite candidate R1's complete example.

## Selectivity, repetition, size
Mean whitespace word counts across 8 outputs per condition: Narrative 184.625 -> 284.375 (+54.0%); article 376.5 -> 415.25 (+10.3%). These are not provider token counts. A larger Narrative is purposeful for evidence but repeats some statements between progression and material; redundancy remains visible in articles, notably C and X. Candidate gains reproducibly on D and Aspire (2/2); C command and labels also 2/2. Candidate X has similar story substance and not a consistent gain in usable code or voice; this is a previously seen evaluation case, not an unseen held-out subject. No blanket benefit from increased length.
E43 candidate Synthesis previously preserved 28/30 essential and 36/50 useful, while Narrative useful 19/50; experiment 44 deliberately selects one rich candidate input per topic, then repeats, so denominators and sample differ. Compare direction, not direct percentage change across experiments.
