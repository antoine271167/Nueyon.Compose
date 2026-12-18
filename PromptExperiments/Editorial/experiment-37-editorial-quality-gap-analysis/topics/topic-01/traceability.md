# T01 — IDecisionClient information traceability

Read together with findings.md and ../../evidence-index.md. S=source-bundle.md; I=selected Idea captured in research.json; R=Research output in synthesis.json $.research.content; Y=Synthesis output in narrative.json $.synthesis.content; N=Narrative in compose-article-input.json $.narrative.content; C=variants/C-initial.md. These are captured outputs or successor inputs, not reconstructed model responses.

The Idea column describes its selected text, not the complete downstream evidence packet. Research still receives the full source. Thus omission from Idea is an early framing signal, not proof of inaccessible information.

| Information element / original provenance | Source | Idea | Research | Synthesis | Narrative | Compose | First material loss |
|---|---|---|---|---|---|---|---|
| Closed answers and three question forms, F04 | Preserved | Preserved | Preserved, Facts 1 | Preserved, Evidence 1 | Preserved | Preserved | None |
| Probabilities over possible answers, F04 | Preserved | Preserved | Preserved, Facts 1 | Preserved, Evidence 1 | Omitted | Omitted | Narrative |
| Typed C# record and named definition/response, F03 | Preserved | Partially preserved | Preserved, Facts 2 | Preserved, Evidence 2 | Partially preserved as typed definitions/results | Partially preserved | Narrative specificity |
| Application/client/provider/model relationship and call, F02–F03 | Preserved | Partially preserved | Preserved, Facts 2–3 | Partially preserved: GetDecisionAsync name/input flow removed | Partially preserved | Partially preserved | Synthesis; reference's connected walkthrough is refinement |
| Ticket category/refund/urgency, multiple questions in one call, F04–F05 | Preserved | Omitted | Omitted as a concrete example | Omitted | Omitted | Omitted | Research, first evidence-bearing output |
| Application routing / human handling, F06 | Preserved | Omitted | Preserved, Facts 7 | Omitted positive use; uncertainty retained | Omitted use | Omitted | Synthesis |
| Local Ollama and Azure exploration routes, F08 | Preserved | Omitted | Omitted | Omitted | Omitted | Omitted | Research |
| Experimental status / API may change, F01 | Preserved | Preserved | Preserved, Facts 5 | De-emphasized explicitly | Omitted | Omitted | Synthesis de-emphasis, Narrative omission |
| Provider input variation and refusal handling, F07 | Preserved | Omitted | Preserved, Facts 6 | De-emphasized; compatibility expansion discouraged | Omitted | Omitted | Synthesis |
| Blog/sample URLs, S1–S3 | Preserved | Omitted | Partially preserved: S1/S2/S3 anchors but no resolvable URLs | Partially preserved as Fact numbers | Omitted provenance | Omitted | Research loses URL resolution; Narrative loses anchors |
| Exact source.dot.net links at types | Not applicable: later verified supplementation | Not applicable | Not applicable | Not applicable | Not applicable | Not applicable | Not pipeline loss |
| Reading-based author introduction, supported opinion and choose own task | Supported editorial interpretation, wording added in refinement | Not applicable | Not applicable | Not observable as intent | Not observable as intent | Omitted editorial development | Missing intent opportunity; not source fact loss |

## Significant loss records

**L01: concrete ticket example.** Frozen F05 specifies category/refund/urgency and multiple questions. R Facts 1–7 retain API definitions and cautions but not that example. I rationale says "central distinction ... what the API is for, and what it is not for." Earliest observable evidence loss: Research, high confidence. Consequence: downstream cannot explain a recognizable task using those concrete details under its exclusive authority rules. Research is instructed to build evidence "for the selected Idea"; Idea scope may explain selection, but exact causal attribution remains medium confidence. Alternatives: generation variability, deliberate concision, unobserved repair. Idea alternatives/judge feedback are unavailable.

**L02: usefulness retained less than caution.** R Fact 7 retains automatic handling and routing to a person; Y selects Facts 1–4 and retains probability uncertainty in Gaps. Positive handling is no longer available to N. Loss at Synthesis is high-confidence observation; minimum-evidence/scope instructions are a strong mechanism hypothesis. It is not proof that factual safeguards inherently prevent useful explanation.

**L03: adoption boundaries and exploration.** Local/Azure options disappear at R, while experimental/refusal facts remain until Y de-emphasizes them. N and C lack the experimental status included once in the reference. Scope selection removes both useful and limiting information, rather than merely adding excessive caveats. Source-informed first-person advice and contextual type links were added later and must not be called lost original facts.

**L04: source chain.** R preserves symbolic source anchors, Y converts much to Fact references, N has no retrieval map and Compose receives no bundle. The system knows original URLs elsewhere but the writer's packet cannot resolve them. High confidence in packet insufficiency; exact preference for dropping links has not been isolated.
