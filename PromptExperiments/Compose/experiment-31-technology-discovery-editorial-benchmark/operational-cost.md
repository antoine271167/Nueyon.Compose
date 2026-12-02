# Operational cost

74 scheduled generation requests passed through the production CLI after correcting prompt tree setup. The earlier 18 launches exited during CLI validation before reaching OpenAI. These logs were preserved. One earlier nonstudy Compose smoke test and ten production Narrative calls are separately archived.

Holdout mean wall time per generation was 3.68 seconds for A and 4.28 for B. It includes process startup and concurrent scheduling. There were 0 scheduled generation failures. The CLI did not expose billing or token usage.

Per-publication review streams accounted for 370 initial reviews across phases. Duplicate reviews, preflight, adequacy, pair reviews and targeted adjudication are archived separately. One malformed legacy review received a fresh format-constrained review. No production prompt, code, configuration or contract changed.
