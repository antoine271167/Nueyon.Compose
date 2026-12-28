# Nuëyon.Compose — Experiment 44: Narrative Information Preservation

## 1. Repository and workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local project workspace:

`C:\Workspaces\Nueyon.Compose`

Codex experiment workspace:

`C:\Workspaces\codex\Compose`

Store the experiment prompt and execution log in the Codex experiment workspace:

- `experiment-44.md`
- `experiment-44.log`

Store the complete experiment artifacts in the project repository, following existing experiment directory conventions.

Suggested directory:

`PromptExperiments/Editorial/experiment-44-narrative-information-preservation/`

Use GPT-6 Luna for experimental model runs, consistent with Experiments 42 and 43.

Communicate with the participant in Dutch.

## 2. Background

Experiments 35–42 established editorial preferences, reference articles and an improved experimental Compose configuration.

Experiment 43 investigated information preservation in Synthesis.

The candidate Synthesis prompt demonstrated meaningful improvements:

| Metric | Baseline | Candidate |
|---|---:|---:|
| Essential information retained after Synthesis | 23/30 | 28/30 |
| Useful supporting information retained after Synthesis | 22/50 | 36/50 |
| Useful supporting information retained after Narrative | 19/50 | 19/50 |
| Original URL occurrences after Synthesis | 0 | 18 |
| Original URL occurrences after Narrative | 0 | 0 |

These counts include accurate, partial and meaningfully generalized retention, where applicable.

Despite the improvement in Synthesis, three of the four primary article comparisons favored the baseline.

The new held-out subject, C# 14 extension members, favored the candidate and received no requested article-specific corrections.

The participant subsequently identified missing source references as a deficiency across all reviewed articles.

Experiment 43 concluded with PARTIAL SUCCESS. Neither the experimental Synthesis prompts nor the experimental Compose prompts were promoted to production.

The primary bottleneck identified for further investigation is Narrative.

## 3. Objective

Determine whether Narrative can preserve substantially more relevant, source-grounded information while continuing to provide a coherent and focused content structure.

Investigate the following hypothesis:

> Narrative currently reduces the available information too aggressively when deciding the central message, content progression and supporting narrative elements. As a result, valuable practical examples, technical prerequisites, commands and source references become unavailable to Compose.

Determine whether improving Narrative results in:

- Better information preservation.
- More concrete and useful examples.
- Better technical explanations.
- Appropriate source references.
- Better final articles.
- Continued factual reliability.

Do not assume that every missing information item originates in Narrative. Distinguish upstream omissions, Narrative omissions and Compose editorial decisions.

## 4. Architectural principles

Preserve the established responsibilities of the agents:

- Idea identifies worthwhile subjects and angles.
- Research collects facts, evidence, examples and uncertainties.
- Synthesis selects and organizes relevant information.
- Narrative determines the content structure and progression.
- Compose generates the requested output format.

Narrative must remain format-agnostic.

It must not contain instructions specific to articles, LinkedIn posts or other publication formats.

Narrative should determine how the central insight can be communicated effectively while preserving the supporting material needed by downstream composition agents.

Narrative must not become a writer or an alternative Research agent.

## 5. Experimental controls

### Variant A — Baseline

Use the current production Narrative prompts.

Pipeline:

Frozen Experiment 43 Synthesis output → Production Narrative → Frozen Experiment 42 Compose

### Variant B — Candidate

Use one improved experimental Narrative prompt configuration.

Pipeline:

Frozen Experiment 43 Synthesis output → Candidate Narrative → Frozen Experiment 42 Compose

For both variants:

- Use identical frozen Synthesis inputs.
- Use identical model configurations.
- Use the exact same frozen Experiment 42 candidate Compose configuration.
- Generate Dutch articles.
- Use the actual application runtime and MAF execution path.

Do not execute Synthesis again during comparative runs.

Do not modify Idea, Research, Synthesis or Compose prompts.

Only Narrative prompts may differ between the two variants.

Record hashes of all relevant prompts, configurations and frozen inputs.

## 6. Preflight

Before executing model runs:

1. Verify repository access and the current remote main branch.
2. Inspect the Git working tree.
3. Read the relevant reports and artifacts from Experiments 35–43.
4. Inspect the exact production Narrative prompts.
5. Inspect the Narrative input and output contracts.
6. Inspect serialization, filtering and mapping between Synthesis, Narrative and Compose.
7. Recover the exact Experiment 42 candidate Compose configuration.
8. Recover the experimental Synthesis outputs from Experiment 43.
9. Verify the .NET SDK, runtime and model access.
10. Build the solution and execute the relevant tests.

Specifically investigate whether source references and supporting evidence can be represented in the existing Narrative output contract.

Determine whether information loss is caused by:

- Prompt instructions.
- Output schema restrictions.
- Input filtering.
- Serialization or mapping.
- Runtime orchestration.
- Model behavior.

Do not change production contracts or application code to overcome structural limitations.

If an essential limitation cannot be addressed through Narrative prompts alone, document it as a separate architectural finding.

Use an isolated checkout or worktree when necessary to protect existing local changes.

Record pre-existing build or test failures separately.

Do not expose credentials or secrets.

Do not silently substitute another model, simulated output or direct provider implementation if the required runtime is unavailable.

## 7. Test subjects and frozen inputs

Use the four established Experiment 43 subjects:

1. Microsoft Agent Framework IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based applications.
4. C# 14 extension members.

Select one information-rich frozen candidate Synthesis output per subject from Experiment 43.

The selected inputs should collectively contain, where available:

- The documented IDecisionClient support-ticket example.
- The Aspire Mermaid command, redirect syntax and formatting requirements.
- Relevant original source URLs.
- The .NET SDK prerequisite and C# file-based application command.
- The C# 14 extension member example.

Select inputs using a documented rule based exclusively on upstream information availability, not previous article quality or participant preference.

Prefer the input that preserves the greatest amount of relevant, source-grounded practical and essential information. Resolve ties using the original run order.

Freeze and record the selected inputs before developing the Narrative candidate.

Use the same selected input for both variants and both repetitions.

C# 14 extension members remains a separate evaluation case because it was introduced as the held-out subject in Experiment 43. Do not describe it as a previously unseen topic in Experiment 44.

Do not invent missing examples, code or source URLs.

Where original information is already absent from a frozen Synthesis input, document that upstream limitation explicitly.

## 8. Information inventory

Create an information inventory for each frozen Synthesis input before executing comparative runs.

Reuse the item identifiers and classifications from Experiment 43 wherever possible.

Identify:

- Central technical capabilities.
- Essential supporting facts.
- Relevant explanatory context.
- Concrete practical examples.
- Code snippets and commands.
- Technical prerequisites.
- Material limitations and risks.
- Supported practical advantages.
- Original source references.
- Relationships between technical components.

Classify each item as:

- Essential.
- Useful supporting information.
- Optional.
- Irrelevant.

Record whether each item is actually present in the frozen Narrative input.

Where possible, identify the original Research evidence and source reference supporting each item.

The objective is meaningful information preservation, not maximum information retention.

## 9. Candidate Narrative prompt

Inspect the existing Narrative prompt and identify instructions that may encourage excessive information reduction.

Develop one focused candidate that preserves the existing responsibility for narrative structure while ensuring that relevant supporting information remains available downstream.

The candidate should encourage Narrative to:

- Identify and maintain a coherent central insight.
- Establish a logical progression of information.
- Preserve the essential supporting evidence.
- Retain relevant concrete examples where available.
- Preserve useful code snippets and commands without introducing errors.
- Preserve important technical prerequisites.
- Retain meaningful relationships between technical components.
- Preserve source references in their original form, associated with the facts they support.
- Distinguish supported benefits from unsupported assumptions.
- Preserve meaningful uncertainty without converting it into mandatory defensive boilerplate.
- Remove irrelevant and genuinely redundant information.

Source-grounded examples must not be reduced to generic labels when their concrete details are valuable for understanding the subject.

Original source URLs must not be replaced by generic labels when the URLs can legitimately be represented in the existing contract.

The candidate must not:

- Invent or reconstruct missing facts.
- Invent source references.
- Introduce unsupported factual knowledge.
- Force every available fact into the final publication.
- Write the final article.
- Prescribe Article or LinkedIn formatting.
- Introduce unnecessary disclaimers.
- Change the Narrative output contract.
- Increase verbosity without a corresponding increase in downstream value.

Prefer a concise, principle-based improvement over an extensive list of narrowly targeted rules.

Save the exact baseline prompts, candidate prompts and prompt diff.

Freeze the candidate before starting the comparative runs.

Do not perform additional prompt-tuning iterations within this experiment.

## 10. Execute the experiment

For each of the four subjects, execute both variants twice.

This results in:

- 16 Narrative generations.
- 16 Compose generations.
- 32 comparative model calls.
- 16 complete generated articles.

Use independent generations with identical configurations and frozen inputs.

For every execution, preserve:

- Complete structured input.
- Complete structured output.
- Original generated article.
- Prompt identifiers and hashes.
- Model configuration.
- Execution duration.
- Token usage, if available.
- Validation results.
- Errors and retries, if any.

Do not manually improve generated outputs.

Use repetition 1 for the primary participant review.

Use repetition 2 for consistency analysis and independent factual and editorial evaluation.

Do not select the best output from multiple generations for presentation.

## 11. Information preservation analysis

Trace every relevant information item through the pipeline:

Synthesis → Narrative → Compose

For each information item, determine whether it was:

- Preserved accurately.
- Preserved partially.
- Meaningfully generalized.
- Distorted.
- Omitted.
- Added without sufficient evidence.

Identify the first stage at which the information becomes unavailable or materially distorted.

Distinguish between:

- Information available to Narrative.
- Information retained in Narrative.
- Information actually available to Compose after runtime mapping.
- Information selected for the final article.

Compose is not required to include every preserved information item.

Compare the following metrics:

- Essential information retention.
- Useful supporting information retention.
- Concrete example retention.
- Code and command retention.
- Prerequisite retention.
- Source reference retention.
- Unsupported additions.
- Redundant information.
- Output size.

Compare the results with Experiment 43 where the inputs and definitions permit a meaningful comparison.

Do not directly compare incompatible retention denominators.

## 12. Source reference validation

Missing source references are an explicit acceptance concern.

For every available original source URL:

1. Verify that it exists in the frozen input.
2. Determine whether Narrative preserves it.
3. Determine whether it is available to Compose.
4. Determine whether Compose uses it appropriately in the article.
5. Verify the attribution against the original evidence.

Evaluate both the presence and correctness of references.

Do not accept fabricated links, incorrect attributions or URLs unrelated to the associated claims.

Source references should appear naturally in the resulting articles, either near the relevant claims or in a concise source list.

This is an output evaluation criterion, not permission to introduce article formatting instructions into Narrative.

When a frozen Synthesis input contains no original URLs:

- Record the upstream deficiency.
- Preserve valid source labels where available.
- Do not require Narrative or Compose to invent missing URLs.
- Do not count the missing upstream URLs as a Narrative failure.

An experiment may demonstrate a successful Narrative-specific improvement despite such an upstream limitation, but full production readiness requires appropriately sourced final articles.

## 13. Factual integrity

Evaluate all generated articles against the original available evidence.

Check for:

- Invented technical capabilities.
- Unsupported claims.
- Distorted explanations.
- Incorrect or misleading code.
- Missing material prerequisites.
- Incorrect source attribution.
- Invented personal experiences.
- Unsupported claims about speed, performance, productivity, accuracy or reliability.

Continue investigating the performance-related concern identified in Experiment 42.

Determine whether unnecessary performance statements or defensive qualifications originate in the frozen input, Narrative or Compose.

Distinguish valid technical uncertainty from unnecessary editorial disclaimers.

Do not modify Compose to address these findings within this experiment.

## 14. Editorial evaluation

Use the participant preferences established in Experiment 35, the reference articles from Experiment 36 and subsequent participant feedback.

Evaluate:

- Attractiveness of the title.
- Strength of the introduction.
- Clarity of the practical value.
- Quality and concreteness of examples.
- Appropriate technical depth.
- Natural and personal Dutch writing.
- Familiar developer terminology.
- Appropriate reading time of approximately two to three minutes.
- Consistency of quality throughout the article.
- Absence of unnecessary disclaimers.
- Absence of predictable AI-style phrasing.
- Appropriate source references.
- Encouragement to try the technology or read more.

Also evaluate the participant's more recent preferences:

- A bold introduction followed by a blank line.
- Natural technical vocabulary rather than literal Dutch translations.
- Avoidance of awkward expressions such as “API-belofte”, “afgebakende vraag” and unnecessary abstract terminology.
- Avoidance of unnecessary contrastive sentences that make the text recognizable as AI-generated.

Evaluate these aspects without modifying the frozen Compose prompts.

Distinguish raw Markdown formatting from presentation or rendering issues.

The main research question remains whether better Narrative information preservation produces more valuable articles.

## 15. Cumulative editorial feedback

The participant explicitly requested that editorial feedback from the different experiments be combined later.

Collect and preserve all new feedback from this experiment in:

`editorial-feedback-register.md`

Where relevant, connect the observations to previously documented feedback from Experiments 35–43.

For each observation, record:

- Experiment and article identifier.
- Original participant wording.
- Relevant article excerpt.
- Preferred alternative, if provided.
- Feedback category.
- Whether the issue has occurred in previous experiments.
- Whether the issue is potentially attributable to upstream content, Compose or presentation.

Suggested categories:

- Natural language and terminology.
- Personal voice and enthusiasm.
- AI-style phrasing.
- Unnecessary qualifications.
- Practical examples.
- Technical depth and length.
- Title and introduction.
- Conclusion.
- Formatting.
- Source references.

Preserve repeated observations rather than deduplicating away their occurrence history.

Do not convert this feedback into additional Compose prompt rules during Experiment 44.

The register will support a later consolidated editorial refinement experiment.

## 16. Blind participant review

Present the two primary articles for each subject to the participant.

Use neutral article identifiers and a recorded randomization procedure.

Balance the presentation order across the four subjects so that the candidate appears first twice and second twice.

Label the outputs only as Artikel 1 and Artikel 2.

Do not reveal:

- Which article belongs to which variant.
- The Narrative prompt differences.
- Automated evaluation results.
- The analyst's preferred article.

Keep condition-identifying metadata out of the participant-facing review materials.

Present one subject at a time.

Ask:

1. Welk artikel vind je beter, of vind je ze gelijkwaardig?
2. Wat maakt het artikel beter of minder goed?
3. Zou je het artikel publiceren?
4. Welke aanpassingen zijn eventueel nog nodig?
5. Zijn de voorbeelden voldoende concreet en nuttig?
6. Zijn de bronverwijzingen voldoende?

Allow the participant to reject both articles, approve both articles or indicate no preference.

Record original feedback verbatim, alongside a separate interpretation.

Wait for the participant's response before proceeding to the next subject.

If interactive participant review must take place in another chat, prepare neutral presentation artifacts and a standalone review prompt.

Resume final evaluation only after receiving actual participant feedback.

Never simulate participant feedback.

## 17. Success criteria

Classify the experiment as GO when:

- The candidate demonstrably improves meaningful information preservation in Narrative.
- Relevant practical examples, technical prerequisites and commands are retained more consistently.
- Compose receives and appropriately uses a meaningful portion of the additional information.
- Relevant original source URLs survive Narrative and reach Compose whenever available in the frozen input.
- Final articles use appropriate source references where the input provides them.
- At least three of the four candidate articles receive an equal or better participant judgment than their corresponding baseline articles.
- At least two candidate articles are preferred.
- At least three candidate articles require no more than minor editorial corrections, apart from explicitly identified upstream reference deficiencies.
- No material factual regression is introduced.
- No unresolved unsupported performance implications remain.
- Repeated generations provide reasonable evidence of consistent improvements.
- Narrative remains selective, coherent and format-agnostic.

The GO decision applies only to the experimental Narrative improvement.

Independently assess full publication and production readiness, including source deficiencies originating upstream.

Classify the experiment as PARTIAL SUCCESS when meaningful improvements are demonstrated but one or more GO criteria remain unresolved.

Classify it as NO-GO when the candidate produces no meaningful improvement or introduces material regressions.

Classify it as BLOCKED when required execution capabilities, inputs, architectural capabilities or participant feedback prevent meaningful completion.

Do not treat small-sample results as statistically conclusive.

A GO decision does not authorize production promotion.

## 18. Required artifacts

Preserve at least the following:

- `experiment-44.md`
- `experiment-44.log`
- `experiment-design.md`
- `execution-manifest.json`
- `prompt-diff.md`
- `information-inventory.md`
- `information-preservation-analysis.md`
- `source-reference-analysis.md`
- `factual-evaluation.md`
- `editorial-evaluation.md`
- `editorial-feedback-register.md`
- `participant-feedback.md`
- `results-summary.md`
- `promotion-recommendation.md`
- `next-experiment-proposal.md`

Also preserve:

- Frozen Synthesis inputs and selection rationale.
- Baseline and candidate Narrative prompts.
- Exact frozen Compose prompts.
- All structured intermediate outputs.
- All original generated articles.
- Neutral participant presentation artifacts.
- Randomization records and final condition mapping.
- Build and test results.

Follow existing repository artifact conventions wherever possible.

## 19. Final report

Provide a final report in Dutch covering:

1. Executive summary.
2. Experimental decision.
3. Exact Narrative prompt changes.
4. Information preservation results.
5. Source reference preservation results.
6. Practical example quality.
7. Participant feedback and preferences.
8. Factual integrity findings.
9. Consistency across repeated generations.
10. Architectural findings.
11. Cumulative editorial feedback.
12. Production readiness assessment.
13. Recommended next experiment.

Explicitly answer:

- Why does Narrative currently discard relevant information?
- Is information loss primarily caused by prompts or architectural restrictions?
- Does the candidate retain useful information more effectively?
- Does the additional information reach Compose?
- Does Compose use that information effectively?
- Are original source references retained?
- Where do any remaining missing source references originate?
- Are the resulting articles genuinely better?
- Which pipeline component should be investigated next?
- Are we ready for consolidated editorial refinement and end-to-end validation?

## 20. Constraints

- Modify only isolated experimental Narrative prompts.
- Do not modify production prompts.
- Do not modify Idea, Research, Synthesis or Compose prompts.
- Do not change agent contracts, production architecture or orchestration.
- Do not modify the LinkedIn Compose configuration.
- Do not add a questionnaire application.
- Do not perform additional prompt-tuning iterations.
- Do not fabricate experimental results or participant feedback.
- Do not start Experiment 45.
- Do not promote any prompts to production.
- Preserve all previous experiment artifacts and unrelated repository changes.

Production promotion requires separate, explicit participant approval after end-to-end validation.

## 21. Delivery

After completing the experiment and participant review:

1. Verify that all required artifacts have been saved.
2. Verify that production prompts and application code remain unchanged.
3. Build the solution.
4. Execute the relevant regression tests.
5. Save the experiment prompt and execution log in `C:\Workspaces\codex\Compose`, if accessible.
6. Commit only Experiment 44 artifacts.
7. Push the commit to the main branch.
8. Verify that the commit is available on the remote repository.

Commit message:

`experiment: evaluate narrative information preservation in experiment 44`

If the Codex experiment workspace is unavailable, preserve the prompt and log in the experiment artifact directory and report the limitation.

Report the final commit hash, artifact locations, build results, test results and experimental decision.

Do not claim successful delivery before verifying the remote commit.

Begin with preflight and historical artifact inspection. Proceed autonomously with the experimental execution, pausing for the required blind participant review.