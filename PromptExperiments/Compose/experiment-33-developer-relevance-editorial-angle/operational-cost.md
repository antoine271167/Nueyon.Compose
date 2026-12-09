# Operational cost

| Arm | Attempts | Invalid/missing Articles | Median CLI ms | Missing reviews (includes undelivered) |
| --- | --- | --- | --- | --- |
| A | 32 | 0 | 3629 | discovery 0, relevance 0, curiosity 0, reader-value 0, factual 0 |
| B | 32 | 1 | 3932 | discovery 1, relevance 1, curiosity 1, reader-value 1, factual 1 |
| C | 32 | 2 | 4053 | discovery 2, relevance 2, curiosity 2, reader-value 2, factual 2 |

Times measure CLI wall time including startup. The CLI exposes no study-wide billing or token totals. Each study generation, initial review and targeted review has an attempt record. The production-model and reviewer access probes are outside study counts.
