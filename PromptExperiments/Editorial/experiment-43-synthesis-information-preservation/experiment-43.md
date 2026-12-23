# Nuëyon.Compose — Experiment 43: Synthesis Information Preservation

## 1. Repository and workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local project workspace:

`C:\Workspaces\Nueyon.Compose`

Codex experiment workspace:

`C:\Workspaces\codex\Compose`

Store the experiment prompt and execution log in the Codex experiment workspace:

- `experiment-43.md`
- `experiment-43.log`

Store the complete experiment artifacts in the project repository, following the existing experiment directory conventions.

Suggested directory:

`PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/`

Use GPT-6 Luna for experimental model runs, consistent with Experiment 42.

Communicate with the participant in Dutch.

## 2. Background

Experiments 35–42 investigated editorial preferences, narrative quality, information preservation and article generation.

Experiment 35 established the participant's editorial preferences. Experiment 36 produced high-quality reference articles.

Subsequent experiments identified potential information loss between Research, Synthesis and Narrative, as well as overly restrictive Compose instructions.

Experiment 42 delivered a substantial improvement in article quality:

- The refined Compose candidate was preferred in two out of three comparisons.
- Both variants were considered equally acceptable in the remaining comparison.
- None of the candidate articles were rejected.
- One candidate article received no requested corrections.
- Some unnatural Dutch phrasing and unnecessary qualifications remain.
- An unresolved performance-related implication in a repeated generation prevented production promotion.

Experiment 42 concluded with PARTIAL SUCCESS.

The remaining problems are no longer exclusively editorial. In particular, relevant practical examples, technical prerequisites and original source references may disappear before Compose receives its input.

The purpose of Experiment 43 is to investigate and improve upstream information preservation without further optimizing the writer.

## 3. Objective

Determine whether an improved Synthesis prompt can preserve more relevant, useful and source-grounded information, resulting in better articles downstream.

Investigate the following hypothesis:

> Synthesis currently focuses too strongly on selecting and supporting a central message, causing valuable explanatory and practical information to be discarded.

The experiment must distinguish:

- Information that was never present in Research.
- Information discarded by Synthesis.
- Information discarded by Narrative.
- Information available to Compose but omitted from the final article.

Do not assume that Synthesis is responsible for every downstream omission.

## 4. Architectural principles

Preserve the established responsibilities of the agents.

- Idea identifies worthwhile subjects and angles.
- Research collects facts, evidence, examples and uncertainties.
- Synthesis selects and organizes relevant information.
- Narrative determines the content structure and progression.
- Compose generates the requested output format.

Idea, Research, Synthesis and Narrative must remain format-agnostic.

Do not introduce article-specific, LinkedIn-specific or other output-format-specific instructions into Synthesis.

Synthesis should preserve information that enables effective downstream communication without determining the final writing style or publication structure.

## 5. Experimental controls

### Variant A — Baseline

Use the current production Synthesis prompts from the verified repository baseline.

Pipeline:

Research → Baseline Synthesis → Production Narrative → Frozen Experiment 42 Compose

### Variant B — Candidate

Use a minimally modified experimental Synthesis prompt designed to improve information preservation.

Pipeline:

Research → Candidate Synthesis → Production Narrative → Frozen Experiment 42 Compose

For both variants:

- Use identical, frozen Research inputs.
- Use identical model configurations.
- Use identical Narrative prompts.
- Use the exact same frozen Experiment 42 candidate Compose configuration.
- Generate Dutch articles.
- Use the actual application runtime and MAF execution path.

Recover and verify the precise experimental Compose system prompt, Article user prompt and supporting configuration from Experiment 42.

Do not substitute the current production Compose prompts.

Do not change Compose to accommodate the Synthesis candidate.

Record hashes of all relevant prompts and frozen inputs.

## 6. Preflight

Before executing model runs:

1. Verify repository access and the current remote main branch.
2. Inspect the Git working tree.
3. Read the relevant reports and artifacts from Experiments 35–42.
4. Inspect the production Synthesis prompts and their input/output contracts.
5. Inspect the Narrative and Compose contracts.
6. Identify the exact Experiment 42 candidate prompt configuration.
7. Verify the .NET SDK, runtime, model access and required credentials.
8. Build the solution and execute the relevant tests.

Do not expose credentials or secrets.

Use an isolated checkout or worktree if necessary to protect existing local changes.

Record any pre-existing build or test failures separately.

If the actual MAF execution path or required model is unavailable, report the blocker. Do not silently substitute another model, simulated output or a direct provider implementation.

## 7. Test subjects

Use the three established reference subjects:

1. Microsoft Agent Framework IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based applications.

Add one previously unused, relevant .NET, C#, Azure or DevOps subject.

The new subject serves as a held-out validation case.

Select it before developing or testing the candidate prompt. It should contain meaningful technical capabilities, practical applications, relevant prerequisites and authoritative sources.

Do not use the held-out subject to optimize the candidate.

Recover the exact frozen Research outputs for the three established subjects from previous experiments where available.

For the new subject, generate Research output once using the existing production pipeline and freeze that output before running either Synthesis variant.

If previous Research artifacts cannot be recovered, document this limitation before generating replacements. Never silently reconstruct missing historical artifacts.

## 8. Information inventory

For each Research input, create an evidence-grounded information inventory before generating Synthesis outputs.

Identify:

- Central technical capabilities.
- Relevant supporting facts.
- Recognizable real-world developer scenarios.
- Concrete practical examples.
- Useful code snippets and commands.
- Supported practical advantages.
- Important prerequisites.
- Material limitations and risks.
- Original source references.
- Relationships between technical components.

Assign stable identifiers to the information items.

Classify them as:

- Essential.
- Useful supporting information.
- Optional.
- Irrelevant.

The classification must be based on the source material and communication value, not on whether an item supports a predetermined article structure.

Do not treat maximum information retention as the objective. Relevant selection remains an essential responsibility of Synthesis.

## 9. Candidate Synthesis prompt

Inspect the existing Synthesis instructions and identify which passages might encourage excessive information reduction.

Develop one focused candidate that encourages Synthesis to preserve:

- The central message and supporting evidence.
- Practical information that makes technical capabilities understandable.
- Relevant examples and recognizable applications.
- Necessary explanatory context.
- Useful code samples or commands when supported by Research.
- Material prerequisites and limitations.
- Original source references.

The candidate must continue to remove duplication, irrelevant details and unsupported claims.

It must not:

- Invent examples, evidence, capabilities or results.
- Introduce unsupported factual knowledge.
- Automatically retain every fact.
- Introduce publication-specific writing instructions.
- Change the Synthesis output contract.
- Increase verbosity without a corresponding increase in useful information.

Prefer a concise, principle-based improvement over a large collection of narrowly targeted rules.

Save the exact baseline prompt, candidate prompt and prompt diff.

Freeze the candidate before starting the comparative model runs.

Do not perform additional prompt-tuning iterations within this experiment.

## 10. Execute the experiment

For each of the four subjects, execute both variants twice.

This results in:

- 16 Synthesis generations.
- 16 Narrative generations.
- 16 Compose generations.

Exclude preliminary Research preparation from these comparative execution counts.

Use independent generations with identical configurations and frozen inputs wherever applicable.

For every execution, preserve:

- Complete structured input.
- Complete structured output.
- Generated article without post-processing.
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

Research → Synthesis → Narrative → Compose

For each information item, determine whether it was:

- Preserved accurately.
- Preserved partially.
- Meaningfully generalized.
- Distorted.
- Omitted.
- Added without sufficient evidence.

Identify the first pipeline stage at which information becomes unavailable or materially distorted.

Distinguish between information preservation in intermediate stages and appropriate editorial selection in the final article.

Compose is not required to include every preserved fact.

Measure and compare:

- Essential information retention.
- Useful supporting information retention.
- Practical example retention.
- Code and command retention.
- Source reference retention.
- Prerequisite retention.
- Unsupported additions.
- Redundant or irrelevant information.
- Output size.

Specifically investigate whether improvements in Synthesis survive the Narrative stage.

If Narrative discards the additional information, report this explicitly rather than modifying Narrative during the experiment.

## 12. Factual integrity

Evaluate all generated articles against the original source material and frozen inputs.

Check for:

- Invented technical capabilities.
- Unsupported claims.
- Distorted explanations.
- Missing material prerequisites.
- Misleading code examples.
- Incorrect source attribution.
- Invented author experiences.
- Unsupported claims regarding speed, performance, productivity, accuracy or reliability.

Explicitly investigate the performance-related concern identified in Experiment 42.

Determine whether similar statements originate in Research, Synthesis, Narrative or Compose.

Do not introduce additional Compose instructions to suppress these statements during this experiment.

Distinguish material factual errors from harmless editorial choices and unnecessary qualifications.

## 13. Editorial evaluation

Use the participant preferences established in Experiment 35 and the reference articles from Experiment 36.

Evaluate:

- Attractiveness of the title and introduction.
- Clarity of the practical value.
- Quality and concreteness of examples.
- Usefulness to a medior developer.
- Technical explanation at an appropriate level.
- Natural and personal Dutch writing.
- Appropriate reading time of approximately two to three minutes.
- Consistency of quality throughout the article.
- Absence of unnecessary disclaimers.
- Absence of predictable AI-style phrasing.
- Encouragement to try the technology or read more.

The main research question is whether improved upstream information results in better articles, not whether the frozen writer eliminates every remaining stylistic weakness.

## 14. Blind participant review

Present the two primary articles for each subject to the participant.

Independently randomize their presentation order using a recorded randomization procedure.

Label them only as Artikel 1 and Artikel 2.

Do not reveal:

- Which article belongs to which variant.
- The Synthesis prompt differences.
- The automated evaluation results.
- The analyst's preferred article.

Present one subject at a time.

Ask the participant:

1. Welk artikel vind je beter, of vind je ze gelijkwaardig?
2. Wat maakt het artikel beter of minder goed?
3. Zou je het artikel publiceren?
4. Welke aanpassingen zijn eventueel nog nodig?
5. Zijn de voorbeelden voldoende concreet en nuttig?

Allow the participant to reject both articles or approve both articles.

Do not force a preference.

Record the participant's original feedback verbatim, alongside a separate interpretation.

Wait for the participant's response before proceeding to the next subject.

If interactive participant review must take place in another chat, prepare neutral presentation artifacts and a standalone review prompt. Resume final evaluation only after receiving the actual participant feedback.

Never simulate participant feedback.

## 15. Success criteria

Classify the experiment as GO only when:

- The candidate demonstrably improves meaningful information preservation across the subjects.
- Relevant additional information survives the Narrative stage.
- At least three of the four candidate articles receive an equal or better participant judgment than their corresponding baseline articles.
- At least two candidate articles are preferred.
- At least three candidate articles are publication-ready or require only minor adjustments.
- Improvement is also demonstrated on the held-out subject.
- No material factual regression is introduced.
- No unresolved unsupported performance implications remain.
- The second repetitions provide reasonable evidence that the improvements are not isolated accidental results.
- Output remains appropriately selective and does not become unnecessarily verbose.
- Architectural responsibilities and format independence are preserved.

Classify the experiment as PARTIAL SUCCESS when meaningful improvements are demonstrated but one or more GO criteria remain unresolved.

Classify it as NO-GO when the candidate produces no meaningful improvement or introduces material regressions.

Classify it as BLOCKED when required execution capabilities, inputs or participant feedback are unavailable.

Do not treat these small-sample results as statistically conclusive.

A GO decision is an experimental recommendation, not authorization for production promotion.

## 16. Required artifacts

Preserve at least the following:

- `experiment-43.md`
- `experiment-43.log`
- `experiment-design.md`
- `execution-manifest.json`
- `prompt-diff.md`
- `information-inventory.md`
- `information-preservation-analysis.md`
- `factual-evaluation.md`
- `editorial-evaluation.md`
- `participant-feedback.md`
- `results-summary.md`
- `promotion-recommendation.md`
- `next-experiment-proposal.md`

Also preserve:

- Frozen Research inputs.
- Baseline and candidate Synthesis prompts.
- Exact frozen downstream prompts.
- All structured intermediate outputs.
- All original generated articles.
- Neutral participant presentation artifacts.
- Randomization records and final condition mapping.
- Build and test results.

Follow the repository's existing artifact conventions wherever possible.

## 17. Final report

Provide a final report in Dutch covering:

1. Executive summary.
2. GO, PARTIAL SUCCESS, NO-GO or BLOCKED decision.
3. Exact Synthesis prompt changes.
4. Information preservation results per pipeline stage.
5. Participant feedback and preferences.
6. Factual integrity findings.
7. Consistency across repeated generations.
8. Results for the held-out subject.
9. Remaining bottlenecks.
10. Production promotion recommendation.
11. Recommended next experiment.

Explicitly answer:

- Does Synthesis discard relevant information?
- Does the candidate preserve that information more effectively?
- Does Narrative retain the additional information?
- Does Compose use the additional information effectively?
- Are the resulting articles genuinely better?
- Which pipeline component should be investigated next?

## 18. Constraints

- Modify only the isolated experimental Synthesis prompts.
- Do not modify production prompts.
- Do not modify Idea, Research, Narrative or Compose prompts.
- Do not change agent contracts, production architecture or orchestration.
- Do not modify the LinkedIn Compose configuration.
- Do not add a questionnaire application.
- Do not fabricate experimental results or participant feedback.
- Do not start Experiment 44.
- Do not promote any prompt to production.
- Preserve all previous experiment artifacts and unrelated repository changes.

Production promotion requires separate, explicit participant approval after end-to-end validation.

## 19. Delivery

After completing the experiment and participant review:

1. Verify that all required artifacts have been saved.
2. Verify that production prompts and application code remain unchanged.
3. Build the solution.
4. Execute the relevant regression tests.
5. Save the experiment prompt and execution log in `C:\Workspaces\codex\Compose`, if accessible.
6. Commit only Experiment 43 artifacts.
7. Push the commit to the main branch.
8. Verify that the commit is available on the remote repository.

Commit message:

`experiment: evaluate synthesis information preservation in experiment 43`

If the Codex experiment workspace is unavailable, preserve the prompt and log in the experiment artifact directory and report the limitation.

Report the final commit hash, artifact locations, build results, test results and experimental decision.

Do not claim successful delivery before verifying the remote commit.

Begin with preflight and historical artifact inspection. Proceed autonomously with the experimental execution, pausing for the required blind participant review.
