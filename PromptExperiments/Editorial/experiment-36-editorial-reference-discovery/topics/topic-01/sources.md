# Topic 01 — source register and evidence

Status: freeze input once `freeze.json` has been written; later changes require a new version, not an overwrite.
Research date: 2026-12-16. Article language: Dutch. Common model input: `source-bundle.md`.

## Primary sources

| ID | Source | Publication | Evidence anchors |
|---|---|---|---|
| S1 | https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/ — Microsoft .NET Blog, Luis Quintanilla | 2026-12-15 | Introducing IDecisionClient; What is a decision model?; When to use a decision model; Pick a protocol and a provider; When a model won't answer |
| S2 | https://github.com/dotnet/extensions/releases/tag/v11.1.0 — official dotnet/extensions release | 2026-12-09 as displayed on GitHub | Experimental API Changes: abstractions, typed decisions, middleware/DI, OpenAI adapter, MEAI001 |
| S3 | https://github.com/luisquintanilla/dotnet-decision-samples — announcement author's linked sample repository | Publication date not established; retrieved 2026-12-16 | README: API status, typed results, local models, prerequisites and sample table |
| S4 | https://packages.nuget.org/packages/Microsoft.Extensions.AI.Abstractions/ — NuGet package metadata | 11.1.0 updated 2026-12-08 | Version and target framework metadata |

S1 initially failed in the web research tool on this turn. Its content had been retrieved in preparation; direct HTTPS retrieval succeeded on this turn and its extracted article text is preserved in source-evidence/announcement-extracted.txt. S3 README is preserved from its raw HTTPS URL in source-evidence/samples-readme.md. Primary release and package metadata were opened through the web research tool. Release and package dates differ; do not call either the announcement publication date.

## Claim map

| Bundle facts | Support | Scope |
|---|---|---|
| F01–F03 | S1 introduction and Introducing IDecisionClient; S2 experimental changes | Experimental release, abstraction and typed APIs |
| F04–F06 | S1 decision-model definition; S3 README and 01-decide sample description | Questions, distributions, typed results and documented support-ticket use |
| F07–F08 | S1 provider section, use cases and refusal handling | Provider neutrality has practical limits; thresholds are application decisions |
| F09–F10 | S1 When to use; S3 sample descriptions | Closed-form decisions versus generative tasks; use ordinary code when it suffices |
| F11–F12 | S3 prerequisites/local model instructions; S4 framework metadata | Sample SDK requirement is distinct from library target compatibility |

## Editorial interpretations and verification boundaries

The support-ticket scenario is a documented example, not our experiment or a measured production outcome. A hypothetical routing policy can illustrate the API, but specific thresholds or success rates must not be presented as validated recommendations. No independent calibration, adoption, accuracy, cost or performance result is established by this bundle. The conceptual value of an explicit decision boundary is an editorial interpretation that must be supported by described mechanics, not converted into a quantified benefit.

No technology sample was executed in this session; only the Nuëyon.Compose generation infrastructure was smoke-tested. Never claim hands-on validation of IDecisionClient.

## Common evidence and handling

All three conditions consume the exact bytes of source-bundle.md. It is a faithful Dutch evidence digest with URLs and anchors, not the complete remote pages. A/B receive it directly. C receives it through the normal source loader; generated intermediate stages necessarily filter/structure it. All raw initial results are retained.

The production workflow produces LinkedIn by default. Retain that output, then pass the exact captured Narrative to the same production Compose agent with Article as its supported format. This additional composition call is the declared format adaptation; no production prompt or code edits. If the result is not Dutch, do not silently translate or replace it.

## Revision-only documentation supplement — 2026-12-16T22:08:06.9168796+01:00
The initial source freeze remains unchanged. The following official API documentation/source pages were verified for contextual links requested during refinement:
- DecisionDefinition<TResult>: https://source.dot.net/Microsoft.Extensions.AI/Decisions/DecisionDefinition%7BTResult%7D.cs.html — XML summary describes typed decision questions and application-owned result properties.
- Typed GetDecisionAsync extensions: https://source.dot.net/Microsoft.Extensions.AI/Decisions/DecisionClientTypedExtensions.cs.html — typed definition/input and typed response.
- IDecisionClient interface: https://source.dot.net/Microsoft.Extensions.AI.Abstractions/Decisions/IDecisionClient.cs.html — provider-neutral inference and core method.
Publication date not established; retrieved 2026-12-16. No additional claims inserted into revision 02. Unverified Microsoft Learn type-page URLs were not used.
