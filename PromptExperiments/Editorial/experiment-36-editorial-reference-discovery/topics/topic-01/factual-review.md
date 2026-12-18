# Factual integrity review — initial outputs

Reviewer: session assistant; source verification only. This is not an editorial judge or a substitute for Antoine's evaluation.
Status: reviewed against frozen source-bundle.md and primary evidence. Initial outputs preserved without edits.

| Output | Claims checked | Finding |
|---|---|---|
| A initial | Announcement date and status F01; abstraction and provider distinction F02; typed APIs F03; closed questions and probabilities F04; support ticket F05; confidence boundaries F06; provider/refusal limits F07; hosted/local options F08; chat/code fit F09–F10; sample/library framework distinction F11 | No material factual contradiction identified. Qualitative usefulness statements are conditional editorial interpretations, not measurements. No fabricated first-hand testing or quantitative benefit. |
| B initial | Definitions and typed calls F02–F04; ticket scenario F05; threshold/calibration boundary F06; code/chat fit F09–F10; provider differences F07–F08; experimental status and framework qualification F01/F11 | No material factual contradiction identified. Described workflow is illustrative; no claimed measured results. The wording about avoiding free-text parsing is supported by typed outputs and S3. |
| C initial | Bounded answer set/types F02–F04; API versus model F02; chat task distinction F09 | Claims are supported. Output omits many available facts, including experimental status, provider qualifications and practical example. It does not assert stable status, production readiness, uniform provider behavior or accuracy. These omissions remain visible; no caveat was added to improve this initial output. |
| C Dutch presentation | Sentence-by-sentence comparison with C English initial | Faithful translation; same title, three paragraphs, scope and qualifications. No added examples, sources, maturity warning or editorial expansion. |

The gate checks truth and claim boundaries, not coverage, enjoyment, persuasiveness, appropriate length or suitability for publication. Those remain for participant evaluation. No external accuracy benchmark or technology execution was performed.

## Execution limitations

- C is the unmodified production workflow followed by an explicit Article composition call on its captured Narrative. The original LinkedIn output is retained.
- The pipeline generated English despite Dutch input. Its original article is retained; a separately prompted translation provides Dutch presentation. This is an additional transformation and limits causal comparison.
- Workflow CLI records selected Idea and subsequent stage outputs/input boundaries. It does not expose every alternative Idea, generator/judge retry, raw provider response, token count or provider request ID. Those unavailable internals are not invented. Full provider telemetry for C is incomplete.
- A/B have exact independent API requests, raw responses, usage and model IDs. Both use the same model and omitted/default sampling configuration; B alone receives the editorial profile. Different prompts can still yield stochastic variation; one sample per condition cannot isolate causality.

No initial output has been edited or regenerated on editorial grounds.
