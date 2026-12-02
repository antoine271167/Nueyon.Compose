# Reproduce

Build and test the source revision named in source-commit.txt using SDK 10.0.404. From the repository root run `dotnet build src/Nueyon.Compose.slnx` followed by `dotnet test src/Nueyon.Compose.slnx --no-build`.

From the Experiment 31 directory, run `node run.cjs verify`, `node verify.cjs`, `node analyze.cjs holdout`, and `node report.cjs`. These commands inspect and recalculate archived work without model calls. The holdout lock records the development metrics as of clearance.

Run `node analyze.cjs development` to recalculate the developmental sample after source adjudication. This writes development-adjudicated/ and preserves the pre-holdout clearance snapshot in development-analysis/.

A new generation sample requires the frozen files and matching relative layout in an isolated checkout, with generation and review paths clear in that copy. Use the same CLI and configured OpenAI model, plus authenticated Copilot CLI. `EXP31_COPILOT_LOADER` can point to the installed loader. Run `node run.cjs generate development`, then `node run.cjs review development`, validate development, and run those commands for `holdout`. Reassess factual findings for the new sample. The archived results are stochastic.

`node sources.cjs` records public body text and dates during preparation. Existing frozen packets are the evidence for replay. `node run.cjs upstream` and `node run.cjs adequacy` document the uniform original preparation using manually selected angles and source excerpts. `node adjudicate.cjs holdout` requests an independent targeted recheck of disputed or invalid factual records. Read its output together with original source excerpts and operator adjudications before recalculating metrics.

The CLI retains returned schema-valid result JSON and logs. A provider response envelope and billed token totals were unavailable through this CLI. The exact user messages are reconstructed from the frozen prompt templates and Narrative inputs in rendered-prompts/.
