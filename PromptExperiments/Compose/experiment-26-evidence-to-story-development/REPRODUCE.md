# Reproduce

Use the baseline commit recorded in model-configuration.json, Node 22, .NET SDK 10.0.404, and authenticated production OpenAI and Copilot environments with gpt-6-luna access. The Copilot npm loader defaults to the Windows npm installation. Set EXP26_COPILOT_LOADER when installed elsewhere. Match the baseline production checkout's line endings because the freeze hashes runtime file bytes.

From the repo root, build and test src/Nueyon.Compose.slnx. From the experiment directory, run `node run.cjs verify`, then `node analyze.cjs development` and `node analyze.cjs holdout` to recalculate archived metrics. The experiment-local Git attributes preserve frozen bytes.

For independent resampling, use a separate checkout with the same layout. Retain the frozen plan and inputs and start with empty outputs and reviews. Run `node run.cjs generate development`, then `node run.cjs review development`. Inspect the development contract and safety checks. Repeat with holdout using the frozen candidate. Default sampling can produce different Articles and judgments. Adjudicate the new sample independently. A completed attempt is never overwritten. An interrupted attempt requires separate accounting.

The request archives under reviews contain the condition-blind payload. The plan links the anonymized ID to its generation after review. Evidence validation is literal, so some responses with plausible judgments remain invalid. An invalid review cannot count toward factual clearance.
