# Reproduce

From the repository root, build and test src/Nueyon.Compose.slnx with SDK 10.0.404. Use the source revision recorded in freeze.json. Run commands below from this experiment directory.

```powershell
node run.cjs verify
node analyze.cjs development
node analyze.cjs holdout
node report.cjs
```

These commands check frozen inputs or recalculate archived results. Read factual-adjudications.json alongside the original and targeted reviews when present. Source text and original handoffs for the ten reused subjects are in the adjacent Experiment 31 archive. Two supplemental source packets and Narrative invocations are in sources/. Timestamp, provider envelope and token information are limited to what the CLI exposed.

A fresh sample needs an isolated copy with output and review destinations clear and the frozen input tree preserved, plus authorized local OpenAI and Copilot credentials. Run generate development and review development through run.cjs, review development coverage with clear-holdout.cjs, then use generate holdout and review holdout. The CLI writes raw contract responses and invocation diagnostics. Review attempts retain raw standard output and parsed results. Interrupted requests require investigation before resuming so a provider attempt is not silently repeated. The study treats draws as stochastic, with model calls replayable as a procedure.
