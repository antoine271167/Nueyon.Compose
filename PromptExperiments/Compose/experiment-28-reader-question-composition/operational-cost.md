# Operational reliability and cost

| Phase | A valid / calls | B valid / calls | A median / p90 / p95 | B median / p90 / p95 |
|---|---:|---:|---:|---:|
| Development | 4/4 | 4/4 | 3.749 / 5.237 / 5.237 s | 4.276 / 6.674 / 6.674 s |
| Holdout | 24/24 | 24/24 | 3.519 / 4.100 / 4.471 s | 3.611 / 4.691 / 4.944 s |

All 56 CLI calls succeeded without runtime exceptions or schema failures. Three holdout content strings contained a nested JSON object (A 2, B 1), a reader-facing delivery failure. The implementation accepts those as strings. B holdout median latency was 2.6% above A and within the frozen 25% margin. Percentiles use nearest rank and include process startup. Timing is descriptive under interleaved concurrent execution.

The study made one independent question-validation call plus 224 Article review calls, of which 216 passed validation. All 32 development reviews passed. Holdout had two editorial-format failures and six factual-format or excerpt failures. One additional valid factual review declared incomplete coverage. No generation or review attempts were replaced. CLI result files and stdout/stderr are archived. Provider-internal transport retry counts, underlying wire responses, token use, and billed costs were not exposed. The metadata model check was separate from the generation count.
