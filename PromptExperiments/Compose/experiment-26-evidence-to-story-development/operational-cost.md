# Operations and cost

The archive contains 24 development and 72 holdout generation attempts and 288 independent review attempts. A production generation probe and independent review probe are outside the evaluated sample. A probe launcher rejected an invalid option before sending a model request. The accepted probes used gpt-6-luna.

All 96 calls returned the expected outer Compose result. There were 0 holdout generation runtime failures. The inner JSON string in Python B3 is a reader-facing contract failure. No attempts were retried for scores. Median holdout generation latency was 4.12 s for A and 4.12 s for B.

| Phase | Review role | A valid/attempted | B valid/attempted | A median seconds | B median seconds |
| --- | --- | ---: | ---: | ---: | ---: |
| Development | editorial | 12/12 | 12/12 | 9.08 | 9.50 |
| Development | development | 12/12 | 12/12 | 16.66 | 16.35 |
| Development | factual | 9/12 | 4/12 | 21.15 | 22.67 |
| Holdout | editorial | 36/36 | 36/36 | 8.63 | 8.81 |
| Holdout | development | 31/36 | 31/36 | 17.54 | 18.61 |
| Holdout | factual | 27/36 | 24/36 | 22.46 | 19.75 |

The adapters did not expose reliable per-call token usage, resolved provider model build IDs or billed amounts. These fields are null. Latency is elapsed process time including startup. Individual repetition values appear in metrics.json.
