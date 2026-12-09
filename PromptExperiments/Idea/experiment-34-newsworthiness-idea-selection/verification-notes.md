# Verification notes

Baseline main and origin/main matched at 3ac1537502f62ae7a1aeefc5c0bb4ae10f5c9f06. .NET SDK 10.0.404 built the full solution twice with zero warnings and errors. 303 discovered tests passed in both runs. The Domain test assembly discovered zero tests. Production .NET and Copilot model access were exercised successfully for the anchor preflight and all study calls with their respective entry points.

Article generation used independent single-agent invocations with the production inputs and prompt files. This exercised the actual production agents and runtime, with the equivalent Facts/Unknowns projection implemented inside the experiment orchestration and a requested Article output instead of the full workflow's hard-coded LinkedIn format. The experiment invokes the production Idea once per study subject, then reuses that accepted P in the independent Research-to-Compose chains. Research and later-stage outputs are fresh for each repetition in both conditions.
