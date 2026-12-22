# Experiment 39 - Pipeline Value Analysis

Status: COMPLETE. Final conclusions and proposed follow-up approved by Antoine. Detailed documentation in English.

## Executive conclusion

On this single C# file-based apps topic, direct generation produced an article Antoine approved as good. The narrative-conditioned Writer was preferred among the three incremental conditions. The Research-conditioned article was also judged good, with a minor length concern. The Synthesis-conditioned article was rejected. Synthesis visibly removed the practical example and links, and Narrative did not restore them. This is evidence for examining information selection, not proof that Narrative improves quality or that any stage can be removed universally.

## Comparison

| Condition | Presentation | Participant response |
|---|---|---|
| A Direct | Baseline | Good, meets E36 target (explicit yes). |
| B Research + Writer | 02 | Good, a little too long. |
| C Research + Synthesis + Writer | 03 | Weak title, benefit appears late, less personal; least good, would not publish. |
| D Research + Synthesis + Narrative + Writer | 01 | Best basis of the three. Good article; 'eenvoudige werkwijze' preferred over 'lichte werkwijze'. |
| E Historical production | Not presented in blind comparison | E38 topic-03 baseline/run-001. Short definition without practical example or links. No new participant judgment. |

A was reviewed separately before B-D. The preference for D is relative and does not constitute publication authorization. See participant-feedback.md for actual Dutch replies.

## Stage contribution

Research retained the JSON example, invocation, source URLs and the local execution observation. Synthesis explicitly excluded the example and local test, retained the mechanism and dropped URLs. Narrative organized the mechanism and added a schematic. Its preferred article still lacks the concrete JSON example. The differing Writer outputs show that presentation can vary even with limited input. The quality ranking cannot be attributed to one stage from a single generation.

## Factual integrity

Manual comparison against the frozen bundle found no material unsupported capability or fabricated personal test in A-D or E. B's local test was supported but received excessive space. D's diagram contained control characters in the original; the chat presentation rendered the separators as arrows. Originals remain intact. See factual-evaluation.md for scope and qualifications.

## Architecture and uncertainty

Retain the production architecture unchanged. Investigate whether Synthesis can preserve practical evidence and references while maintaining focus, or whether the Writer can use Research directly. A/B changes both the source packet and selected Idea influence. B/C and C/D reuse upstream outputs but each Writer generation is a single sample. E differs in several historical settings, so it cannot isolate Compose. No universal conclusions about agent value, repeatability or audience preference follow.

## Execution and delivery

Seven generation-stage executions: four Writers and one each Research, Synthesis and Narrative. Historical E reused. Configured GPT-6 Luna throughout; Writer responses returned the requested model. Upstream CLI does not expose returned model, token usage or retries. No extra topics or repetitions. Build succeeded with zero warnings/errors. Production and earlier artifact hash verification is recorded separately. Git delivery is verified on main after publication.

## Next experiment

See next-experiment-proposal.md for a separately authorized replication focused on Synthesis and source preservation. No Experiment 40 started.
