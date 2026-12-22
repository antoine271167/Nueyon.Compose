# Experiment 41 — Compose integration and validation

## Decision: PARTIAL SUCCESS — no production promotion
All 12 actual MAF Compose executions succeeded; all outputs Dutch and valid structured ComposeResult. No upstream calls, no production changes. The integrated candidate won all 3 primary comparisons; two were almost publishable after language editing and the third was judged good, with an AI-like style reservation. All three baselines were explicitly rejected. The intervention reproduces meaningful editorial improvements within the production runtime, addressing both major Experiment 40 limitations. It does not yet justify promotion: residual language/idiom issues and a potentially unsupported negative speed implication in one C# article require resolution. No material fabricated capability, personal test or invented source was identified; the speed implication is an explicit factual-boundary concern, not proof of actual performance.

## Integration
Existing CLI run compose, production DI, IChatClient, MAF AIAgent.RunAsync, structured ComposeResult parsing and validation. Complete external prompt trees; production baseline unchanged except shared experimental Dutch request. Candidate system consolidates source-grounded generic writing responsibilities, resolves conflicts in examples and interpretation, and Article-specific user prompt ports Experiment 39 writer guidance and participant editorial profile. Shared system changes were experimental Article-only, and are not authorized for other formats. LinkedIn prompt hash unchanged.

## Comparison
| Topic | Preferred | Absolute quality | Remaining issue |
|---|---|---|---|
| IDecisionClient | Candidate | Nearly publishable; substance, personal voice and depth approved | Five unnatural Dutch phrases; second half language weaker |
| Aspire/Mermaid | Candidate | Nearly publishable | Scope/option terminology; no substantive correction requested |
| C# file-based apps | Candidate | Good article | AI-like contrastive constructions, unnatural hypothetical wording; analyst factual boundary concern |
All baselines rejected as not usable/publishable. Participant responses are preserved verbatim in participant-feedback.md. Repetition 2 supports candidate's explanatory substance, while formulaic phrasing, repeated caveats and endings remain inconsistent. No second repetition rated by participant.

## Factual and technical evidence
Six exact Narrative and source hashes match Experiment 40. Narrative alone provided to Compose; source bundles used only during manual evaluation. No external research or additions to generation input. Twelve successful MAF runs, 2.911–12.041 seconds. The CLI exposes the parsed structured result, not raw provider/agent text, token usage, returned model, or finish metadata. The configured model is gpt-6-luna. No runner retries; provider internal retry metadata unavailable.
Solution build passed, with package vulnerability lookup warnings (NU1900); full preflight tests 302 passed, one pre-existing Research fixture line-ending mismatch, Domain no tests discovered. Post-run build passed; Compose 9/9 and CLI 37/37 passed. Production source and former experiments unchanged.

## Remaining limits
Upstream Narrative did not include source URLs, richer concrete examples, C# command examples or complete Aspire topology. T03/1 lacks SDK version in the supplied Narrative. These restrict standalone substance and cannot be fixed by fabricating facts. The treatment combines generic editorial freedom and profile, so it cannot isolate each instruction. Single participant and two samples per topic. Mapping was randomized prior to presentation and not disclosed in the chat until after review, but preparation tool output contained mapping so absolute blinding cannot be guaranteed.

## Promotion and next step
Do not promote. Preserve candidate exactly, with no change to production. Follow-up should target natural Dutch phrasing and grounded illustrations, maintaining voice through the ending, and precise performance/benefit boundaries. Use a minimal controlled intervention with the same matched inputs and MAF runtime, evaluate whether quality improves without factual degradation; defer upstream changes to a separately authorized experiment. See promotion-recommendation.md and next-experiment-proposal.md.

## Workspace
Remote production baseline commit 854ba32c799b362961696b6bc2cde8375b0452f3. Original local checkout was stale and contained untracked earlier experiment files. All experiment execution took place in an isolated checkout of current main. Only Experiment 41 artifacts intended for delivery.
