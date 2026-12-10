# Reproduce the benchmark

From the repository root in PowerShell.

```powershell
$exp = 'PromptExperiments/Idea/experiment-35-founder-editorial-benchmark'
dotnet run --project "$exp/src/Nueyon.Compose.Experiment35.Web" -- verify
dotnet build "$exp/src/Nueyon.Compose.Experiment35.Web"
dotnet test "$exp/tests/Nueyon.Compose.Experiment35.Tests"
dotnet build src/Nueyon.Compose.slnx
dotnet test src/Nueyon.Compose.slnx --no-build
```

The verify command reconstructs the dataset, answer key and manifest in memory and compares the bytes. It validates archived source hashes, URLs and dates, P/Q identities, Research inputs, reader-facing validity and F2 exclusions. Use `-- prepare` in place of `-- verify` to recreate the three frozen Experiment 35 files. Both commands read Experiment 34 and operate without network access after build. The HTTP workflow test uses port 5035 with an isolated temporary directory. Stop the evaluation app before running it.

The analysis command requires a finalized response export matching the frozen dataset. It creates the three report files in the analysis directory. Automated fixtures write to temporary directories. Human exports and generated reports are ignored by Git.
