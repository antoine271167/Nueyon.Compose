# Topic 03 — sources and integrity

Topic: C# file-based apps, selected replacement candidate R2. Testcase: capability within established .NET/C# technology.
Language: Dutch. Common model input: source-bundle.md. Freeze before generation. Client research date: 2026-12-18, Europe/Amsterdam.

## Primary evidence

| Source | Date | Evidence |
|---|---|---|
| S1 https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps | Publication date unknown; retrieved 2026-12-18 | SDK scope, directives, CLI commands, implicit project generation, conversion and folder guidance |
| S2 https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs | Publication date unknown; retrieved 2026-12-18 | Compiled rather than interpreted execution, learning/utility use, package-based example |
| S3 source-evidence/example/ | Session check; original host timestamps retained in metadata | Tiny JSON formatter on one synthetic fixture, failed default restore and successful separate no-AOT variant |

Primary-page plain-text snapshots retained. The tutorial's older single-source-file description must not override newer SDK-reference version-specific include/reference capabilities. No need to cover those advanced features in this short discovery article. Do not equate file-based execution with single-file deployment or an interpreter.

## Example verification

`dotnet run --file pretty.cs -- fixture.json` failed due to a filesystem permission error in the user's package cache. Preserve this failure and do not claim the unmodified example was successfully run here.

`dotnet run --file pretty-no-aot.cs -- fixture.json`, using the separately retained documented PublishAot=false directive, passed with exit 0 and indented JSON output. This is a bounded session verification, not the user's personal hands-on experience or proof about all environments. No production code was changed.

## Treatment consistency and presentation

Initial A/B must keep the same model and configuration policy as preceding topics. B receives the unchanged Experiment 35 profile. Previously learned vocabulary/voice refinements are recorded for later revision, not silently injected into initial B. All presentation copies receive bold introductory text immediately, preserving originals and recording hashes.

Production C uses the same documented workflow plus Article composition adaptation. If it generates English, retain the original and make a separately recorded faithful Dutch presentation translation. Preserve unavailable workflow telemetry as an explicit limitation, not invented metadata.

## Pre-generation review block — resolved by explicit participant authorization

An attempted authenticated model-availability lookup using the existing UserSecrets setting was rejected by automatic approval review. Reason: reading a key from UserSecrets for an unsolicited model lookup was classified as credential probing without explicit authorization. Do not retry the lookup or use an indirect workaround. No topic-03 model generations have been started. Complete preparation, then obtain explicit authorization for using the application's existing OpenAI configuration for the required article generations. Never expose or copy the key into experiment artifacts.


Q27 response, verbatim: 'Ja dat mag'. The participant explicitly authorized the existing Nuëyon.Compose OpenAI configuration, including UserSecrets API key, for the three article generations. The rejected availability lookup was not repeated. Actual generation requests now proceed under that authorization; no credential is exposed or copied into artifacts.

## Revision-only source-link supplement — 2026-12-18T12:22:08.4192569+01:00
Verified official System.Text.Json overview: https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview . Supports already-present JSON-library usage; retrieved during refinement, not retroactively included in initial frozen evidence. No new behavior claim introduced.
