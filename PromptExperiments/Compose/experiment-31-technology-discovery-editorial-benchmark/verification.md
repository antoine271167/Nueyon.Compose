# Final verification

The study started on local main at d06ae64db2019bae108bf0458fb3077357976004. The remote main matched that SHA and the working tree was clean. The final build with .NET SDK 10.0.404 returned zero warnings and zero errors. All 303 discovered tests passed across the application, infrastructure and host suites. The Domain test assembly discovered zero tests.

The development fixtures, source snapshots, source timestamps, production and variant prompt trees, review instructions and plan are hashed in freeze.json. The initial incomplete prompt trees triggered local validation errors, archived alongside the rejected initial freeze. The operative freeze was written before any development provider call. The candidate bytes were carried unchanged through holdout clearance. Recomputable checks and counts are in verification.json.

The live Microsoft Agent Framework follow-up also identifies the Cosmos DB integration as a Python-only preview on September 4, after the July source used for the benchmark. This cross-check was applied during final source review. It is not a new experimental input. [Microsoft Agent Framework follow-up](https://devblogs.microsoft.com/agent-framework/native-memory-for-microsoft-agent-framework-with-azure-cosmos-db/)

All experimental output branches and failed attempts are archived in this directory. The study commit is scoped to this directory on main. The provider did not expose a wire response envelope or billable usage via the production CLI. The archive retains the exact delivered CLI JSON, rendered Article inputs, frozen shared system prompt, local CLI failures and independent review responses.

The configured OpenAI model override, if present, was verified against the study alias without exposing credentials. A precommit scan checked common token patterns and exact locally configured credential values without logging their contents. No matches were found. Git's whitespace check allowed CRLF and the final blank line in the frozen source-provenance record.
