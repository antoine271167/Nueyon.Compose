# Reproduce

From the repository root, use .NET SDK 10.0.404 and Node 22. Build and test src/Nueyon.Compose.slnx. Production agent execution requires the existing authorized local credentials. Review requires an authenticated GitHub Copilot CLI. Automated reviews reuse the invocation helper from Experiment 32.

Run study.cjs with initialize, source-review, source-freeze, ideas, idea-review and idea-freeze in a clean experiment copy when starting a fresh paid run. The archive uses the committed frozen snapshots. collect.ps1 is an inventory provenance utility for the original feeds and indexes. Live feeds rotate, so it cannot reproduce the original inventory after feeds change. Use the archived snapshots to replay. The stricter freeze and pre-generation amendment record the one-pair finding and the separate exploratory contrast.

Use study.cjs generate and review only in an authorized execution. It reuses recorded attempt directories and will fail on a request already written without a completed attempt. Investigate such launches before resuming. Run analyze.cjs to recompute metrics and human-packet.cjs to regenerate the packet. The analysis denominator is planned draws for acceptance and available reviewed draws for continuous scores. Results are stochastic. Review the factual adjudications and source context alongside the aggregate.
