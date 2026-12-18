# Topic shortlist

Research date: 2026-12-16, Europe/Amsterdam. Status: candidates only; no topic approval or frozen source bundle yet. Source selection was based on current primary-source developments, not reuse of earlier experiment subjects. Discovery value and editorial fit below are researcher interpretations, not established reader novelty.

| Candidate | Testcase | Discovery angle and familiar task | Initial primary evidence | Material qualification |
|---|---|---|---|---|
| T1 — IDecisionClient | New technology | A .NET abstraction for closed-form model decisions, illustrated by routing a support ticket. Potentially useful to developers who know chat APIs but have not considered decision-specific APIs. | Microsoft .NET Blog, 2026-12-15: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/ | Experimental API; model probabilities are not proof of correctness. Verify provider capabilities and sample prerequisites during source preparation. |
| T2 — NuGet staged publishing | New capability in established technology | Upload and validate a package privately, with publication as a separate maintainer action. Familiar task: preparing a multi-package release or coordinated security fix. | Microsoft .NET Blog, 2026-11-17: https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/ | Opt-in; final promotion is through the website. Staged content expires, and a release group is not a guarantee of simultaneous public availability. |
| T3 — Aspire resource graph export | Practical quick win | Export a running application's resource graph as Mermaid for a pull request or onboarding discussion. Small adoption step for teams already using Aspire. | Aspire Blog, 2026-11-17: https://devblogs.microsoft.com/aspire/whats-new-aspire-17/ ; current CLI reference: https://aspire.dev/reference/cli/commands/aspire-describe/ | Requires a running AppHost and compatible tooling. Export is a resource-graph snapshot, not a full architecture specification. |

## Evidence notes

T1: the announcement identifies `IDecisionClient` in `Microsoft.Extensions.AI` as experimental and describes predefined answer options. The support-ticket application is documented. Avoid turning model confidence into calibrated correctness without evidence.

T2: the announcement describes private validation before promotion by an authorized maintainer. Normal push remains available. Do not call staging unlisting or describe roadmap CLI commands as delivered functionality.

T3: the announcement documents Mermaid export. The CLI reference confirms `--format Mermaid`, snapshot behavior and the requirement for a running AppHost. It omits configuration values, parameters and endpoints from the graph; it is not a live synchronization mechanism.

## Other candidates considered

- HybridCache stampede protection: useful but less fresh for this current-development selection. Not rejected as an editorial topic generally.
- Microsoft.Testing.Platform integration with dotnet test: professionally relevant; the discovered introductory post predates the three chosen announcements.
- DocumentExtractionClient: potentially suitable, but the article could not be opened through the research tool in this session; no unsupported details retained.
- Aspire AddDotnetProject: useful established-tool capability, but choosing it alongside the Aspire graph would reduce subject diversity.

## Next decision

Present the three candidates to Antoine and ask which topic to start with. Topic selection is not article approval. Complete that topic's source freeze, initial comparison, interview and explicit reference approval before generating variants for another topic.

## Replacement candidates for third topic — 2026-12-18T11:37:58.1217213+01:00
NuGet staged publishing is dropped from active consideration after Antoine says it seems somewhat boring for a developer. This is his editorial-interest judgment, not independent audience evidence. Proposed alternatives R1 EF Core named query filters, R2 C# file-based apps, R3 HybridCache request coordination. Primary documentation URLs and scope notes recorded in the chronological log. None selected or approved; original NuGet proposal retained for provenance.
