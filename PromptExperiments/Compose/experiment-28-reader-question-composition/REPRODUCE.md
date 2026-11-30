# Reproduce

Use the production baseline in `freeze.json`, .NET SDK 10.0.404, Node 22, OpenAI access to `gpt-6-luna`, and authenticated Copilot CLI 1.0.117. Preserve frozen bytes. Build with `dotnet build src/Nueyon.Compose.slnx` and test with `dotnet test src/Nueyon.Compose.slnx --no-build` from the repository root.

From the experiment directory, run `node run.cjs verify` and `node analyze.cjs holdout` to verify hashes and recalculate scores from archived attempts. The CLI uses absolute paths for fixture and prompt trees. Set `EXP28_COPILOT_LOADER` if the installation differs from the Windows npm default.

For resampling, copy the experiment in an isolated checkout with the same relative layout and start with empty generation and review directories. Run `node run.cjs generate development`, then `node run.cjs review development`. Check delivery and validation before repeating both steps with `holdout`. The model calls incur usage. The runner skips finished attempts and halts on a started attempt without a completion record. Account for interruptions separately. Preserve the plan, source packets and fixed questions. Re-adjudicate the new sample. Default sampling may change Articles and reviews.
