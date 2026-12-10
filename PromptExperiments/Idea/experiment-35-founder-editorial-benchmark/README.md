# Founder editorial benchmark · Experiment 35

**READY FOR HUMAN EVALUATION.** Human results have not yet been collected.

Run this from the Nuëyon.Compose repository root with the .NET 10 SDK.

```powershell
dotnet run --project PromptExperiments/Idea/experiment-35-founder-editorial-benchmark/src/Nueyon.Compose.Experiment35.Web
```

Open [the benchmark at http://127.0.0.1:5035](http://127.0.0.1:5035). The ASP.NET Core Razor Pages application binds to IPv4 loopback. Keep the terminal running during the assessment. The application and archived text work offline after the local build. Opening official Microsoft links requires a connection.

1. Select **Start evaluation**. Rate the interest, novelty and click intention for each of the 10 announcements. Give your first impression before opening the official links. Use **Skip** for any question you prefer to leave unanswered.
2. Select **Submit news round** to unlock eight publication pairs. Read both unchanged Articles and compare Publication X with Publication Y. You can revise earlier answers in either round before finalization.
3. **Previous**, **Next**, **Save answers** and round navigation submit the current screen. Refresh or restart on the same address to resume the last saved screen. Save the current screen before exporting progress or closing the tab.
4. **Export Progress** downloads `founder35-progress-<evaluation-id>.json`. Use **Import Progress** to resume from that file, including in another browser. If a browser already has an evaluation open, confirm the switch. The server keeps the old local file.
5. On the last publication pair, select **Review submission**. Confirm and select **Finalize evaluation** to lock the answers. Select **Export Results** to download `founder35-results-<evaluation-id>.json`.

Progress lives in `local-state/` under this experiment, outside the web root. An HTTP-only cookie on the chosen address points to its local file. Clearing cookies, switching browser profiles or changing the host spelling can break automatic resume. Keep a progress export if you need to transfer or recover your session.

## Dataset

| Item | Count |
| --- | ---: |
| News subjects | 10 |
| Publication pairs | 8 |
| Reader-facing Articles displayed | 16 |
| Source-only subjects | 2 |
| Experiment 34 Compose outputs | 54 |
| Ineligible historical outputs due to serialized JSON | 4 |
| Ineligible historical outputs due to confirmed material errors | 2 |

The Microsoft Agent Framework builder skills announcement is included as a source-only historical anchor. NuGet.org staged publishing is the other source-only subject. The remaining 32 eligible historical outputs are outside the frozen comparison because they are additional draws or lack a distinct matching Idea.

## Reveal and analysis

After finalization, save the export locally and pass its location to the analysis command.

```powershell
dotnet run --project PromptExperiments/Idea/experiment-35-founder-editorial-benchmark/src/Nueyon.Compose.Experiment35.Web -- analyze "C:/path/to/founder35-results-<evaluation-id>.json"
```

This writes `analysis/report.md`, `analysis/results.json` and `analysis/subject-comparison.csv`. The app serves blinded X/Y comparisons. The analysis command reads `Private/answer-key.json` and reveals their origins. The answer key, archive and application code are inspectable in the local checkout, so keep those files closed until finalization. Treat results as calibration for one evaluator, one sample and one draw per arm. See [protocol](protocol.md) for diagnostic thresholds and [reproduction instructions](REPRODUCE.md) for verification.
