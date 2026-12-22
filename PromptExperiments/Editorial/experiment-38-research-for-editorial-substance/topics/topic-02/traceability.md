# T02 traceability

Source F identifiers refer to input/source-bundle.md. All entries concern both repetitions unless a run is specified. Direct evidence is in CONDITION/run-NNN/{research,synthesis,narrative,compose}-output.md and successor input JSON.

| Source element | Condition | Research | Synthesis | Narrative | Compose | Earliest limitation |
|---|---|---|---|---|---|---|
| F10 frontend/API/database/cache topology | Baseline | Absent both | Unavailable | Absent | Absent | Research |
| F10 frontend/API/database/cache topology | Candidate | Absent both | Unavailable | Absent | Absent | Research |
| F09 generic start/export/share workflow | Baseline | Facts 7 / 8 | Export/PR use retained | Simplified | Simplified | No new candidate-only gain |
| F09 AppHost -> CLI -> renderer relationship | Candidate | Fact 7 / Fact 6, plus Fact 8 renderer definition in run 002 | Broader workflow de-emphasized | Export/render fragment | Export/render fragment | Synthesis |
| F02 Aspire component context | Baseline | Running AppHost in 001; services/database context in 002 Fact 2 | Excluded from selected evidence | AppHost assumed | AppHost assumed | Research in 001; Synthesis in 002 |
| F02 Aspire component context | Candidate | Facts 2 / 2 | Wider resource model excluded | Limited to graph associated with AppHost | AppHost assumed | Synthesis |
| F04 command with redirection | Both | Full command retained | Bare command or command reference only | No file redirection | No file redirection | Synthesis |
| F07 snapshot/no follow | Both | Retained | Excluded from selected evidence | Absent | Absent | Synthesis |
| F08 GitHub fence | Both | Retained | Retained (optional in candidate 001) | Retained | Retained | None |
| F05 resource references versus runtime traffic | Both | Retained | Evidence or gap scope retained | Constraint retained | Resource relationship wording; explicit negative only baseline 001 | No false traffic claim identified |
| S1-S4 original URLs | Baseline | Symbolic anchors only | No registry | Absent | Absent | Research |
| S1-S4 original URLs | Candidate | Actual URLs in Facts | No registry/URLs | Absent | Absent | Synthesis |

Candidate adds explanatory definitions/provenance but not the missing concrete topology. The generic sharing use already survived baseline; it cannot establish a recovered application example. Omitting optional flags is reasonable; losing minimal resource definitions/snapshot context leaves a narrow capability note. No final claims automatic diagram refresh or complete runtime tracing.

Temporal limit: baseline/002 completed 18 December, candidate/002 completed 22 December after a failed no-result Research request. This secondary pair cannot independently establish a prompt effect uncontaminated by provider/time drift. Primary run-001 pair is contemporaneous.
