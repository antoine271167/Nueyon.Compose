# T02 — Aspire/Mermaid information traceability

Definitions follow ../../evidence-index.md. Idea is the selected text, not the full Research packet. R and Y come from successor capture fields; N from compose-article-input.json; C is original English Article. Symbols refer to artifacts, not token-level attention.

| Information element / provenance | Source | Idea | Research | Synthesis | Narrative | Compose | First material loss |
|---|---|---|---|---|---|---|---|
| Export running AppHost graph as Mermaid, F01/F04 | Preserved | Preserved | Preserved, Facts 1–2 | Preserved, Evidence 1 | Preserved | Preserved | None |
| Full file-export command with redirection, F04 | Preserved | Partially preserved, bare command | Preserved, Facts 2 | Partially preserved, redirection removed | Partially preserved | Partially preserved | Synthesis |
| Aspire components and AppHost purpose, F02 | Preserved | Partially preserved | Partially preserved: running AppHost, no services/database context | Partially preserved | Partially preserved | Partially preserved | Research context loss |
| Mermaid renderer and visual conversion, F03/F09 | Preserved | Partially preserved | Partially preserved via GitHub use, no general explanation | Partially preserved | Partially preserved | Partially preserved | Research loses explicit component explanation |
| PR resource/reference change scenario, F09 | Supported editorial interpretation, frozen before runs | Partially preserved as use case | Partially preserved, Facts 5 startup/export/share | De-emphasized to availability and no-measurement caveat | Partially preserved as generic sharing | Partially preserved as generic sharing | Research loses change situation; Synthesis further weakens it |
| Frontend/API/database/cache topology, F10 | Supported editorial illustration, frozen | Omitted | Omitted topology; illustrative caveat only in Unknowns | Omitted | Omitted | Omitted | Research |
| GitHub mermaid fence wrapper, F08 | Preserved | Omitted | Preserved, Facts 4 | Preserved, Evidence 3 | Preserved | Preserved | None; Idea omission does not prevent retention |
| Snapshot and re-export requirement, F07 | Preserved | Omitted | Preserved, Facts 6/Unknowns | Omitted | Omitted | Omitted | Synthesis |
| Resources/reference scope, not traffic trace, F05 | Preserved | Partially preserved | Preserved, Facts 3 | Preserved, Evidence 4 | Preserved as scope / constraint | Preserved as resource references; no traffic claim | Boundary substantially preserved |
| Running AppHost / optional target, F06 | Preserved | Partially preserved | Partially preserved: running requirement; apphost flag omitted | Partially preserved | Partially preserved | Partially preserved | Research for optional flag only |
| Actual source URLs, S1–S4 | Preserved | Omitted | Partially preserved, symbolic anchors only | Partially preserved, F anchors only | Omitted | Omitted | Research loses URL map; Narrative loses source anchors |
| Cache added to existing API in PR, reference wording | Added during reference refinement; grounded in frozen F09/F10 | Not applicable | Not applicable | Not applicable | Not applicable | Not applicable | Exact scenario not lost source text; its ingredients were available |
| Natural resourceoverzicht / author assessment | Refinement and participant language | Not applicable | Not applicable | Not observable intent | Not observable intent | Different wording; NL translation confound | Not a source-fact loss |

## Significant loss records

**L01: worked illustration.** F10 provides an expressly illustrative four-component topology. R Unknowns says examples are not actual captured exports, but the positive topology is absent. Earliest evidence loss: Research (high). Research may have judged it peripheral to a command-sharing Idea; no actual retry explanation is available. Stronger example retention is plausible, not demonstrated to improve final output.

**L02: Synthesis trims practical setup and refresh.** R Fact 2 includes the complete redirected command; Y Evidence 1 has the bare command only. R Fact 6 preserves snapshot/no-follow; Y Evidence/constraints omit refresh. High-confidence losses. Editorial impact: reader lacks the saved-file operation and currency boundary present in the reference. The latter is a material limitation, so indiscriminate removal of caution is not the answer.

**L03: excessive benefit restriction.** R Unknowns excludes established improvements in understanding/review because no outcomes were measured. Y and N tell the writer not to claim that the diagram improves "reviews, understanding, or saves time." Avoiding measured-benefit claims is justified; treating explanatory usefulness in a clearly hypothetical PR as equally unavailable may be overbroad. High confidence in wording, medium in its causal effect. Source bundle cautions, faithful non-invention, and stochastic choices are alternative explanations.

**L04: source visibility.** URLs become source labels and then vanish. N receives no general Mermaid definition, topology or source map. Compose can state the wrapper operation but cannot recover the missing grounded illustration under its semantic firewall.

**Negative control.** The PR relevance and GitHub wrapper do survive. Therefore Idea does not always choose a conceptual correction and the pipeline does not erase every practical detail. A single universal "Idea failure" explanation does not fit all topics.
