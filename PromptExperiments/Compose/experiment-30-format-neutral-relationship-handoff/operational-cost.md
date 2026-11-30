# Operations and cost

| Phase | A valid / called | B valid / called | A median / p90 ms | B median / p90 ms |
|---|---:|---:|---:|---:|
| development | 8/8 | 8/8 | 4568.5 / 6805 | 4828 / 6008 |
| holdout | 30/32 | 31/32 | 3619 / 5159 | 3550 / 6332 |

B median holdout latency changed -1.9%. The production CLI returned three nested JSON bodies in eia-3-A, python-3-A, python-4-B. All three are archived as delivery failures. No retry was performed. An Article envelope with a serialized object in its body fails the predeclared delivery check. There were no CLI exit failures.

The writer used the configured gpt-6-luna model with production disk prompt bytes and the OpenAI ChatClient provider. There was neither an environment nor a user-secrets model override. The CLI exposes elapsed process time, stdout/stderr and the output object. It does not expose backend token use, transport retry counts or billed cost. GitHub Copilot CLI recorded 12 preparation, 29 equivalence and anchor-check, and 308 Article review invocations in fresh processes. All 308 Article review invocations returned parseable records. Three of those records failed deterministic excerpt validation. The separate authentication probes confirmed the alias on OpenAI and Copilot model access.
