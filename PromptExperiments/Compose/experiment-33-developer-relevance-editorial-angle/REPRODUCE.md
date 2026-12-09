# Reproduce

Build the production solution from repository root with .NET SDK 10.0.404. Run study.cjs from any directory via Node. The verify command checks frozen bytes. The prepare and pre-review commands are for an isolated fresh run with no study outputs. Inspect and adjudicate source and equivalence reviews before freeze. Run generate development then review development. Inspect development before making a holdout-lock.json keyed to the SHA-256 of freeze.json. Then run generate holdout and review holdout. Generation uses authorized local credentials, and reviews use a fresh Copilot CLI session per request. Preserve attempt directories. If a request exists without an attempt, investigate provider state before resuming. Draws are stochastic.

Use analyze.cjs to recompute outcomes from archived results. Review raw factual findings and independent adjudication decisions alongside the metrics.
