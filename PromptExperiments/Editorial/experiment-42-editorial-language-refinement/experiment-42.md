# Experiment 42 — Editorial Language Refinement
## Decision: PARTIAL SUCCESS; no production promotion

The focused Article-only refinement improves primary participant preference (two wins, one equivalent acceptable result). Both conditions received substantially positive judgments. The refined candidate preserves explanatory substance and achieves one very strong article without requested corrections. However, not all language/voice issues disappear, the repeat samples remain inconsistent, and an unresolved C# R2 performance implication prevents GO. No material factual regression is established and no production code or prompt changed.

| Topic | Baseline | E42 candidate | Participant result |
|---|---|---|---|
| IDecisionClient | Good, would publish after editing | Good, fewer reported language/caveat corrections | Candidate preferred |
| Aspire/Mermaid | Good, improve example | Good, improve example | Tie; both publishable after improvement |
| C# file-based apps | Very strong; AI-like final contrast | Very strong; no corrections requested | Candidate preferred |

See participant-feedback.md for actual feedback and mapping after primary review. One participant, one primary sample per topic with a second analyst-reviewed repetition. Both conditions now good (unlike the old E41 production control); stochastic variation limits causal claims about individual prompt changes.

## Prompt changes
Only three passages in the frozen E41 candidate Article user template replaced: idiomatic peer Dutch and voice consistency in the second half; naturally contextualized hypothetical examples and symmetric evidence requirements for benefit comparisons; preference for direct varied sentences and meaningful contrasts only. Shared system and all other templates remain identical between conditions. Exact diff and frozen hashes included. No model changes, additional context, upstream calls or extra prompt iterations.

## Factual and editorial analysis
No fabricated capabilities, personal experiences, sources or observed tests found. Candidate C# R2 says there is no reason to infer a performance difference; unnecessary and potentially misleading, not a measured claim of parity. A related factual-boundary issue remains unresolved although E41's precise negative-speed implication did not recur. Material factual regression not demonstrated; GO requires no unresolved performance comparisons. Language and endings improve in primary feedback but not consistently across repetitions. Repetition 2 remains analyst-reviewed only. T02 both examples use placeholders; T03 R1 lacks .NET 10 prerequisite because absent from Narrative. Concrete examples and source links are upstream information-preservation issues, not permission to invent details.

## Technical results
12/12 production CLI/MAF Compose calls succeeded (9,082–13,302 ms); all Dutch nonempty structured ComposeResult; zero upstream calls, zero runner retries. Configured model gpt-6-luna; returned model ID, raw provider payload, token usage and finish reason unavailable via CLI. Exact input and prompt hashes and original parsed articles retained. .NET SDK 11.0.101, runtime 10.0.16. Both builds succeeded, NU1900 vulnerability lookup warnings; full preflight 302 passed/1 pre-existing Research CRLF/LF mismatch and Domain no tests discovered. Compose 9/9 and CLI 37/37 passed. Prior experiment and production files unchanged.

## Next steps and delivery
Retain experimental candidate, no production promotion. Focus separately on upstream retention of source-grounded practical examples, references and prerequisites; do not begin further Compose tuning automatically. Contingent format-scoped Article integration only after evidence clears the factual blocker and explicit approval. Current remote baseline 542cf4d8418722226dba0a701e0e8340a9e62b27, original checkout left untouched because stale/untracked files. Isolated checkout used for experiment and delivery. Delivery verification recorded separately.
