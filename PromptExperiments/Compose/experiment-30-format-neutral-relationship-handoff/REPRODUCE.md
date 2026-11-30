# Reproduce

From the repository root, build and test `src/Nueyon.Compose.slnx`. This study used Node 22, .NET 10, production host user secrets and an authenticated Copilot CLI 1.0.117.

To reproduce the archived analysis, run these commands inside this directory:

```powershell
node factual-audit.cjs
node factual-audit.cjs record
node analyze.cjs
node relationship-audit.cjs
node summarize.cjs
node verify.cjs
```

The holdout lock and pre-generation freeze guard the original code and files. The audit scripts verify the factual and relationship adjudication against the archived outputs and regenerate the affected metrics. Raw classifications remain available.

Replay generation from copies of the frozen input files in a clean artifact directory with the original relative repository layout. The runner guards existing attempt paths against overwrite. Run `node run.cjs generate development` followed by `node run.cjs review development`, then repeat those commands for `holdout` when development validation is cleared. The recorded preparation sequence was `prepare`, `equivalence`, `anchors`, `adjudicate`, `recheck`, `preflight`, and `freeze`. Preparation and model calls are stochastic. Those actions in the runner document the original experiment and its specific pre-freeze corrections.
