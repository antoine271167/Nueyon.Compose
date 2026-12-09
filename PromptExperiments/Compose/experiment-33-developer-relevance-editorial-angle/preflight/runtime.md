# Verified runtime

- Initial branch main, clean working tree, and local and remote HEAD 252ecf018df11a1d78746f8d1cbe8a546ede18e9.
- .NET SDK 10.0.404. Production build and tests passed before generation and after the output run. The Domain test assembly discovered zero tests. The three other assemblies passed 303 tests.
- The effective appsettings model was gpt-6-luna under Production configuration. No environment-specific config file or local model override was present. A real production Compose call succeeded. Its Article and CLI diagnostics are archived here.
- The GitHub Copilot CLI returned the requested READY probe using gpt-6-luna. The probe was checked in the terminal. The pre-generation source and equivalence attempts have separate full records.
- Run agent compose resolves the production ComposeInput/ComposeResult contract and OpenAI ChatClient. Every study call used the on-disk production prompt tree. The handoff JSON contained the Narrative and existing Article format spec. No source, inventory, angle grade or review request was passed separately to Compose.
- Reproduce in a Windows checkout with the same production prompt line endings and equivalent SDK build. The experiment's Git attributes preserve frozen artifact bytes. The local verification also checks the compiled CLI and appsettings digests.
