# Prioritized improvement strategy

No interventions were implemented. Priority reflects evidence, expected value and testability, not arbitrary numerical scoring.

| Order | Intervention | Benefit and evidence | Effort / architectural impact / regression risk | Independent test |
|---|---|---|---|---|
| 1 — E38 | Preserve one source-grounded explanatory task/example in Research Facts, with a resolvable source and relevant boundary | Earliest material example omission observed on all three topics (RC2); restores available input before tuning final prose | Small prompt-only experiment; existing schema/filter; risk of overlong or off-scope Research, or later stages still dropping example | Hold selected Ideas, source, configuration and downstream prompts fixed; compare Research and resulting downstream retention |
| 2 — contingent | Change Synthesis from minimum proof to minimum sufficient explanation, preserving task and material prerequisite | Explicit exclusions observed; T01 application routing, T02 refresh and T03 uses/SDK disappear here | Small/medium prompt change; no necessary architecture change; risk of feature inventory or broader story | Freeze enriched Research from E38; change Synthesis alone and replay downstream |
| 3 — contingent | Preserve a source registry / explicit evidence references across packets | All three lose resolvable citations (RC3) | Prompt-only retention probe possible; durable contract may require code/schema work; extra context/citation mismatch risk | Compare resolved links and factual coverage using frozen story content |
| 4 — later | Propagate independent format-neutral discovery intent | Missing explicit target and sticky technical correction scope (RC1) | Multiple inputs/prompts may be involved; risks confounding scope, style and evidence effects | First isolate Idea ranking on frozen bundles, then follow fixed selected Ideas through later stages |
| 5 — later | Allow supported author assessment and proportional boundaries in Compose after evidence improves | Participant evidence strong for voice/caveats; Article user prompt restricts evaluations (RC4) | Small format-specific change; risk of fabricated experience or unsupported benefit | Same richer Narrative, writing-only treatment; factual gate plus participant evaluation |
| 6 — defer | Extra upstream evidence path or role consolidation | Could avoid irreversible loss/overlap | Higher contract/architecture/testing cost; authority conflicts and verbosity | Require targeted changes to demonstrate insufficiency before architectural ablation |

## Quick wins and cautions
Keeping useful task information in Research Facts fits the existing deterministic transfer path. Source URLs can be retained as evidence metadata without asking upstream agents to write an article. A documented SDK prerequisite or refresh requirement can remain a concise factual boundary rather than a paragraph of generic caution.

These are feasible implementation opportunities, not verified quality improvements. E38 should not simultaneously rewrite Idea, Synthesis and Compose, inject the entire profile everywhere, fix format routing, remove judges or add a new evaluator. Such a bundle would make cause attribution weaker.

Do not restore every source detail. A/B and participant refinements show that exhaustive mechanics and irrelevant caveats also miss the target. Preserve useful explanation, provenance and material boundaries; do not make exact reference text, word count, one code block or one opening style an acceptance target.

## Why Research first rather than a complete rewrite
All three missing illustrations are already absent before Synthesis. A Synthesis-only or Compose-only experiment cannot restore those exact source facts through the existing input contracts. Research has the source and an existing transferable Facts section; a narrow retention change directly tests that observable bottleneck.

There is a serious, useful uncertainty: unchanged Synthesis may still reject the example as outside the selected angle. If so, E38 establishes a local retention gain without solving final quality and identifies the next isolated test. Do not label such a result end-to-end success. The proposal therefore measures both local evidence retention and final editorial quality.
