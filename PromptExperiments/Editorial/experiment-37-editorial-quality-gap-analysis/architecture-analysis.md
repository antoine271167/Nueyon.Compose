# Workflow architecture and information contracts

## Revision separation
- Experiment 36 workspace-verification.json records production HEAD 729514331eae7b68525e4a91b18cdd31f5fc8143.
- Current remote inspected: 38d6771bf0c9355a9e4f7a0f842a9255c8823337. Git diff between these revisions has no src changes; its publication adds Experiment 36 artifacts.
- Each topic retained production prompt snapshots under generation-prompts/production. All 39 snapshot files (13 per topic) match current local prompts byte-for-byte.
- Original local E36 and remote checkout content match after newline normalization. Raw hashes differ for 77 files because checkout converts line endings. Frozen hashes apply to their recorded original bytes; do not silently label normalized hashes as raw hashes.
- Production configuration was reported as gpt-6-luna with existing configuration. We did not open secrets or claim complete C per-call provider/model telemetry. No evidence of production revision drift was found; lack of full telemetry still limits execution attribution.

## Actual data paths
SourceContextLoader loads top-level Markdown in ordinal filename order with source boundaries. StoryInput contains Content only. Workflow stores source and selected Idea, chooses ideas[0], gives Research both, and then passes progressively narrower packets.

| Destination | Actual input | Evidence access absent from packet |
|---|---|---|
| Idea | Original StoryInput.Content | Explicit validated audience/discovery intent/profile |
| Research | Original source + SelectedIdea | Explicit independent editorial brief |
| Synthesis | SelectedIdea + Research Facts and Unknowns only | Original source; other Research sections; resolvable source registry unless repeated in Facts |
| Narrative | SelectedIdea + Synthesis.Content | Original source and complete Research |
| Compose | Narrative.Content + CompositionSpec.Format | Selected Idea/audience, profile, Research, Synthesis, source registry |

Evidence: src/Nueyon.Compose.Application/Workflows/StoryWorkflow.cs (Create*Executor methods); Agents/Synthesis/SynthesisResearchFilter.cs; Domain/{StoryInput,SynthesisInput,NarrativeInput,ComposeInput,CompositionSpec}.cs; captured JSON fields in E36 topics. Agents render only these listed values and start fresh sessions.

## What is restrictive
The Content strings do not impose a small fixed schema length or prohibit examples. The restrictions are mainly authority/instruction choices and absent explicit preservation/provenance fields. The minimum-evidence selection rules and the Narrative/Compose exclusive authority rules make early omissions effectively irreversible without rerunning or supplying new evidence.

Editorial scope becomes sticky: Synthesis says the selected Idea defines scope and Research must not expand it; Narrative cannot choose another story. A corrective distinction can therefore become the whole product explanation. T02 proves this happens even less dramatically when a useful angle is selected: its illustration/refresh context still erodes.

Research→Synthesis deterministically removes Interpretations, Development sequence and Editorial relevance. This is a real information restriction, but no retained trace proves the lost JSON/topology/ticket example was present solely in those removed sections. Keep that mechanism separate from demonstrated omissions in Research itself.

Source attribution erodes from full URLs in bundles to symbolic labels in Research, then local Fact/F references, then unreferenced prose. The final writer lacks a registry to resolve citations. Passing a fact number without its referenced source creates an evidential dependency that the successor cannot satisfy.

## Editorial intent versus format
Being format-agnostic need not mean being purpose-agnostic. A useful technology discovery for medior developers is editorial intent; Article/LinkedInPost, title/lead formatting and length/presentation belong at Compose. Current StoryInput/CompositionSpec have no editorial-intent carrier; the E35 profile was treatment B, not injected into C. This gap is established as a missing input, not a measured cause of all quality differences.

Workflow hardcodes LinkedInPost. E36's unchanged supported Article call uses the same captured Narrative with format Article, and still produces sparse output. Format routing is a real production limitation, but fixing it alone would not have restored examples already lost upstream. Treat future format-routing work separately from evidence-retention tests.

## Architecture alternatives to investigate

| Alternative | Evidence-based case | Limits / cost |
|---|---|---|
| Keep five roles; targeted evidence-selection prompt change | Existing Content contract can carry grounded examples; no structural rewrite necessary | Later stages may still discard them; primary E38 probe |
| Revise information contract to retain task/example + source map | Explicitly protects source-backed explanation/provenance across selection | More application/test work; risk of turning optional content into mandatory coverage |
| Propagate validated editorial intent independently of format | Fits E35/E36 target without coupling upstream to post/article layout | Multiple-input/prompt changes; isolate after initial probe |
| Give selected downstream agents a provenance/evidence sidecar | Allows bounded recovery and citation without new outside knowledge | Multiple factual authorities/conflicts and verbosity risk; needs clear precedence |
| Adjust or consolidate Synthesis/Narrative responsibilities | Current runs exhibit repetitive narrowing | No causal comparison establishes redundancy; defer rather than remove agents |
| Remove stages / replace with direct generation | Direct B was preferred in this dataset | Confounded comparison and refined references do not establish superiority or migration value; not recommended as first intervention |

The current architecture may be capable of better output through targeted changes. Its contracts make information loss consequential, but a broader rewrite is not justified by three samples. Keep upstream format-agnostic; require factual boundaries to survive improvements.
