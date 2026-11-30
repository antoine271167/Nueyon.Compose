# Final verification

- Baseline checkout and live origin/main were both `374f025d305bbf236e5de22a8ab5b2a73255cc2e` on main. The checkout was clean at preflight.
- .NET SDK 10.0.404 built the full solution with 0 warnings and 0 errors before and after the experiment. All 303 discovered tests passed. The Domain test assembly discovered zero tests.
- Frozen prompt, configuration, source, upstream, handoff, review and inventory hashes were reverified. There are four development and eight separate holdout subjects, ten exact archived A strings and two repaired common A strings.
- All 80 generation attempts, 77 delivered Article bodies, 3 invalid bodies and 308 Article review requests are retained. The validation logs account for three review excerpt failures. Factual coverage is complete for delivered outputs under the archived evidence. Both confirmed material claims were source-checked and linked to their raw reviews and Article headlines.
- The raw and adjudicated metrics can be recomputed from the archived artifacts. The freeze and holdout lock preserve decision thresholds, analysis code and review instructions before holdout.
- The experiment-local credential-pattern scan cleared. The production tree has no changes relative to the source commit. The multi-line CLI JSON files preserve original CRLF bytes.
