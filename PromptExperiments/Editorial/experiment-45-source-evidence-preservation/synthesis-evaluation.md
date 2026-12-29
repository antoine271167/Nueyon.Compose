# Synthesis evaluation
24/24 valid structured runs using identical frozen per-topic Research candidate outputs, passed through the exact production filter. Baseline is the E43 candidate, candidate adds a concise evidence-transfer paragraph; no other component changed in A/B. The comparison uses the pre-frozen evidence inventory and lexical match proxy, with the six selected Research outputs as fixed input. D8 was absent from the chosen Research result; metrics below are coverage against original inventory, rather than automatically attributing every missing item to Synthesis.
| Metric (12 outputs per variant) | E43 candidate | Refined candidate |
|---|---:|---:|
| Essential evidence lexical match | 30/36 | 34/36 |
| Useful evidence lexical match | 25/60 | 41/60 |
| Exact original URLs | 28/34 | 32/34 |
| Output words | 3685 | 4197 |
| Valid outputs | 12/12 | 12/12 |

Held-out TimeProvider useful 5/10→9/10, essential 5/6→6/6, URLs 3/4→4/4; ValidateOnStart useful 6/10→8/10, essential 6/6 both, URLs 4/4 both. Candidate preserves example code, package and framework for T, concrete code and failure condition for V. X preserves exact string extension declaration and usage yet omits .NET 10 SDK in both runs. C retains both original source URLs and SDK in both runs, but discards complete JSON example and command despite their presence in frozen Research; it explicitly argues that example is off-scope. These remaining deficits matter for practical understanding. D omits less relevant package URL and some provider details, A generally improves referenced sources while preserving the command. Selected candidate's first C/X/T/V outputs were semantically inspected, and the retained technical meanings are supported by frozen source evidence. No claim of exhaustive factual validation. Candidate selected because improved E/U and references both on established and held-out subjects; remaining deficits prevent declaring upstream fully ready. No further tuning iteration.
