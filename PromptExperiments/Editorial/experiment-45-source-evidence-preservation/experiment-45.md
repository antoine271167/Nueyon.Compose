# Nuëyon.Compose — Experiment 45: Source & Evidence Preservation

## 1. Repository and workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local project workspace:

`C:\Workspaces\Nueyon.Compose`

Codex experiment workspace:

`C:\Workspaces\codex\Compose`

Store the experiment prompt and execution log in the Codex experiment workspace:

- `experiment-45.md`
- `experiment-45.log`

Store the complete experimental artifacts in the project repository, following existing experiment directory conventions.

Suggested directory:

`PromptExperiments/Editorial/experiment-45-source-evidence-preservation/`

Use GPT-6 Luna for experimental model runs, consistent with previous experiments.

Communicate with the participant in Dutch.

## 2. Background

Experiments 35–44 investigated editorial preferences, information preservation, narrative quality and article generation.

The most relevant results are:

### Experiment 43 — Synthesis Information Preservation

The experimental Synthesis candidate improved information preservation:

- Essential information retained: 28/30 versus 23/30.
- Useful supporting information retained: 36/50 versus 22/50.
- Original URL occurrences retained: 18 versus 0.

However, Narrative subsequently discarded much of the additional information.

### Experiment 44 — Narrative Information Preservation

The experimental Narrative candidate demonstrated significant improvements:

- Useful supporting information retained in Narrative: 36/36 versus 24/36.
- Useful supporting information retained in articles: 31/36 versus 20/36.
- Available original URL identities retained through Narrative and Compose: 12/12 versus 0/12.
- Candidate articles preferred in three out of four primary comparisons.

The existing Narrative output contract and runtime mapping were capable of passing this information to Compose without architectural changes.

However, two subjects still lacked original source URLs before Narrative was executed:

- C# file-based applications.
- C# 14 extension members.

Several practical examples, code fragments and technical prerequisites were also lost upstream.

The participant explicitly requested more relevant source references, preferably placed close to the associated information in the article.

No experimental prompts have been promoted to production.

## 3. Objective

Determine whether Research and Synthesis can consistently provide sufficient, accurate and source-grounded information for downstream Narrative and Compose.

The experiment must investigate two distinct questions:

1. Does Research collect and preserve sufficient relevant evidence?
2. Does Synthesis retain that evidence when selecting and organizing the central insight?

Resolve upstream information deficiencies before performing the consolidated editorial refinement of Compose.

The final deliverable should include a verified collection of information-rich Narrative outputs suitable for Experiment 46.

## 4. Hypotheses

Investigate the following hypotheses independently.

### H1 — Research evidence completeness

Research may omit relevant source references, concrete examples, code snippets or material prerequisites that are available in the original evidence.

### H2 — Synthesis evidence preservation

Synthesis may discard relevant source references and supporting evidence that were correctly collected by Research.

### H3 — Architectural information loss

Input filtering, schema restrictions, serialization or agent-to-agent mapping may prevent relevant evidence from reaching downstream agents, independently of prompt behavior.

Do not assume which hypothesis is correct.

Determine the first point of information loss for each missing item.

## 5. Architectural principles

Preserve established agent responsibilities:

- Idea identifies worthwhile subjects and angles.
- Research collects facts, evidence, examples, source references and uncertainties.
- Synthesis selects and organizes relevant information.
- Narrative determines content structure and progression.
- Compose generates the requested output format.

Idea, Research, Synthesis and Narrative must remain format-agnostic.

Research and Synthesis must not contain article-specific, LinkedIn-specific or other publication-format-specific instructions.

The objective is sufficient relevant evidence, not maximum information collection or retention.

Preserve factual integrity and meaningful editorial selection.

## 6. Preflight

Before executing model runs:

1. Verify repository access and the current remote main branch.
2. Inspect the Git working tree.
3. Read the relevant reports and artifacts from Experiments 35–44.
4. Inspect the current production Research prompts.
5. Inspect the Research input and output contracts.
6. Inspect the experimental Synthesis candidate from Experiment 43.
7. Inspect Research-to-Synthesis filtering, serialization and mapping.
8. Recover the exact Narrative candidate configuration from Experiment 44.
9. Recover the exact Compose candidate configuration from Experiment 42.
10. Verify the .NET SDK, runtime and model access.
11. Build the solution.
12. Execute relevant regression tests.

Investigate the actual runtime payload received by each agent, not only the intermediate artifact stored on disk.

Specifically inspect whether Research facts, examples, references, evidence identifiers and source URLs are preserved when constructing SynthesisInput.

Use an isolated checkout or worktree when necessary to protect existing local changes.

Record pre-existing build or test failures separately.

Do not expose credentials or secrets.

Use the actual application runtime and MAF execution path.

Do not silently substitute another model, simulated output or direct provider implementation if the required runtime is unavailable.

## 7. Test subjects

Use the four established subjects:

1. Microsoft Agent Framework IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based applications.
4. C# 14 extension members.

Add two previously unused subjects relevant to .NET, C#, Azure or DevOps developers.

Select the new subjects before developing candidate prompts.

Prefer subjects for which authoritative sources provide:

- A meaningful technical capability.
- Recognizable practical applications.
- Concrete examples.
- Relevant code snippets or commands.
- Important prerequisites.
- Original source URLs.

The two new subjects serve as held-out validation cases.

Do not use their comparative results to optimize the candidate prompts.

Preserve the Selected Idea and subject scope for every comparative condition.

## 8. Phase 1 — Historical diagnosis

Perform a detailed investigation of the original evidence and intermediate outputs from Experiments 43 and 44.

Trace the available information through:

Original sources → Research → Synthesis input → Synthesis output → Narrative → Compose

Specifically investigate:

### IDecisionClient

- Original API documentation references.
- Published support-ticket example.
- Relevant API names and usage.
- Probability-related technical information.
- Material experimental API considerations.

### Aspire and Mermaid

- Original Aspire documentation.
- Mermaid and GitHub documentation.
- Exact export and redirect commands.
- Relevant formatting requirements.
- AppHost prerequisites.
- Concrete resource topology examples, when available.

### C# file-based applications

- Original Microsoft Learn references.
- .NET SDK prerequisites.
- Supported execution commands.
- Practical JSON processing example.
- Relevant compilation and project-generation behavior.

### C# 14 extension members

- Original Microsoft documentation references.
- Concrete extension declaration examples.
- Example usage.
- Relevant SDK and language prerequisites.
- Important technical restrictions.

For every missing information item, determine whether it was:

- Absent from the original evidence.
- Omitted by Research.
- Removed by Research-to-Synthesis filtering.
- Discarded by Synthesis.
- Discarded by Narrative.
- Available to Compose but omitted from the article.

Create a detailed root-cause analysis.

Do not modify prompts until the diagnosis has been documented.

## 9. Phase 2 — Evidence inventory

Create a frozen, source-grounded evidence inventory for each of the six subjects.

Reuse existing verified source material for established subjects wherever appropriate.

For newly selected subjects, use authoritative sources such as official documentation, official repositories, release announcements and documented examples.

Preserve the original source material and URLs used during the experiment.

For every information item, record:

- Stable evidence identifier.
- Technical claim or information item.
- Original source URL.
- Relevant supporting source excerpt or evidence location.
- Classification.
- Availability in the original input.
- Whether the item is needed for practical understanding.
- Whether the item is required for factual accuracy.

Classify information as:

- Essential.
- Useful supporting information.
- Optional.
- Irrelevant.

Include concrete evidence covering:

- Technical capabilities.
- Practical applications.
- Documented examples.
- Code snippets.
- Commands.
- Component relationships.
- Material prerequisites.
- Important risks and limitations.
- Supported practical advantages.
- Source references.

Associate original source references with the information they support.

Do not require every available URL or technical detail to be retained downstream.

Determine the minimum sufficient evidence needed to explain and practically understand the selected idea.

Freeze the evidence inventory before candidate evaluation.

## 10. Phase 3 — Research improvement

Execute this phase only if the historical diagnosis identifies meaningful Research deficiencies.

### Variant R-A — Baseline Research

Use the current production Research prompts.

### Variant R-B — Candidate Research

Develop one focused experimental Research prompt configuration addressing the identified deficiencies.

The candidate should encourage Research to:

- Collect sufficient evidence supporting the selected idea.
- Preserve original source URLs.
- Maintain the relationship between facts and their sources.
- Preserve relevant documented practical examples.
- Preserve useful code snippets and commands accurately.
- Identify material technical prerequisites.
- Distinguish established facts from uncertainty.
- Avoid unsupported factual additions.
- Avoid collecting unnecessary peripheral information.

Do not turn Research into a writer or narrative planner.

Freeze the candidate before comparative runs.

### Comparative execution

For each subject, execute both variants twice.

Use identical Selected Idea inputs, source access, source snapshots or equivalent frozen evidence inputs, model configuration and runtime behavior wherever the existing architecture permits this.

Record the actual evidence presented to both variants.

If source acquisition cannot be frozen or replayed through the supported runtime, document the resulting comparability limitation. Do not silently replace the production research path with a different implementation.

Evaluate Research output before passing it downstream.

Measure:

- Essential evidence completeness.
- Useful supporting evidence completeness.
- Original URL preservation.
- Practical example completeness.
- Code and command accuracy.
- Prerequisite completeness.
- Unsupported factual additions.
- Irrelevant information.
- Output size.

Select the Research configuration for subsequent validation using these technical measures, not article preference.

If the production Research configuration is sufficient, retain it without modification.

## 11. Phase 4 — Synthesis improvement

Execute this phase only if meaningful information loss remains attributable to Synthesis.

### Variant S-A — Existing experimental candidate

Use the exact frozen Synthesis candidate from Experiment 43.

### Variant S-B — Refined experimental candidate

Develop one focused improvement addressing the confirmed remaining evidence-preservation deficiencies.

The candidate should:

- Preserve the central evidence-supported insight.
- Retain relevant supporting facts.
- Preserve original source URLs and their factual associations.
- Preserve useful concrete examples.
- Preserve relevant code snippets and commands.
- Preserve material technical prerequisites.
- Maintain appropriate information selection.
- Remove irrelevant and redundant information.
- Avoid unsupported factual additions.

Do not introduce publication-specific instructions.

Do not change the Synthesis output contract.

Use concise prompt improvements rather than extensive collections of subject-specific instructions.

### Comparative execution

Select and freeze a Research output for each subject using a documented, predetermined evidence-completeness rule.

Use identical frozen Research inputs for both Synthesis variants.

For each subject, execute both variants twice.

Compare the following:

- Essential evidence retention.
- Useful supporting evidence retention.
- Original source URL retention.
- Concrete example retention.
- Code and command retention.
- Technical prerequisite retention.
- Unsupported additions.
- Redundant information.
- Output size.

Freeze the candidate before execution.

Do not perform additional tuning iterations based on comparative results.

If the Experiment 43 Synthesis candidate already performs sufficiently, retain it unchanged and skip unnecessary tuning.

## 12. Architectural information loss

If the investigation identifies information loss caused by runtime mapping, filtering or contract limitations rather than prompts:

- Document the exact component responsible.
- Identify the information removed.
- Explain why a prompt-only change cannot resolve it.
- Identify the smallest appropriate architectural correction.
- Document its potential impact on existing contracts and other output formats.
- Provide a proposed regression test.

Do not introduce production architecture or contract changes within this experiment.

If such a change is required, report it as a separate decision requiring participant approval.

Do not add instructions that encourage agents to misuse unrelated output fields to circumvent structural restrictions.

## 13. Experimental isolation

Research and Synthesis changes must be evaluated independently.

Do not change both prompts simultaneously during an A/B comparison.

The condition matrix must make it possible to distinguish:

- Research improvements.
- Additional Synthesis improvements.
- Combined downstream performance.

Do not attribute improvements to a component when multiple uncontrolled variables differ.

For every executed phase, preserve:

- Exact baseline and candidate prompts.
- Prompt hashes.
- Frozen inputs.
- Complete intermediate outputs.
- Model configuration.
- Execution duration.
- Token usage, if available.
- Validation results.
- Errors and retries.

Record skipped phases and explain why they were unnecessary.

Do not perform model calls solely to satisfy a predetermined execution count when the diagnosis demonstrates that a phase is unnecessary.

## 14. Phase 5 — Downstream validation

After selecting the best experimentally supported Research and Synthesis configurations, verify the downstream pipeline:

Selected Research → Selected Synthesis → Frozen Experiment 44 Narrative → Frozen Experiment 42 Compose

Use the exact experimental prompt configurations recovered from Experiments 42 and 44.

Do not modify Narrative or Compose.

Execute two independent downstream validation runs for every subject.

Generate Dutch articles through the actual MAF runtime.

Verify that:

- Essential evidence survives the full information path.
- Relevant practical examples reach Narrative.
- Relevant technical prerequisites reach Compose.
- Original source references reach Compose.
- Generated articles contain appropriate references.
- Code examples are accurate.
- No unsupported technical claims are introduced.

Do not manually improve generated outputs.

The resulting articles are used primarily for factual and information-preservation validation, not further Compose stylistic optimization.

## 15. Source reference validation

Source references are a mandatory quality requirement.

For every article, investigate:

- Whether sufficiently relevant authoritative sources were collected.
- Whether original source URLs were preserved through Research.
- Whether those URLs survived Synthesis.
- Whether Narrative retained them.
- Whether Compose received them.
- Whether the article uses appropriate source references.
- Whether each reference supports the associated information.

The participant prefers source references close to the relevant information in the text.

Record reference placement and sufficiency as downstream editorial observations.

Do not modify Compose to address reference placement during Experiment 45.

Do not require one citation per sentence.

Do not count excessive, redundant or unrelated links as an improvement.

Never invent, guess or reconstruct missing URLs.

Verify existing source identities against the original evidence and perform source accessibility checks when available.

Distinguish source accessibility from factual relevance and attribution correctness.

## 16. Factual integrity

Evaluate all downstream validation articles against the original verified evidence.

Check for:

- Invented capabilities.
- Unsupported factual claims.
- Distorted technical explanations.
- Incorrect source attributions.
- Fabricated source references.
- Missing material prerequisites.
- Incorrect commands.
- Misleading code examples.
- Invented personal experiences.
- Unsupported performance claims.
- Unsupported claims of productivity, reliability or accuracy improvements.

Compile or otherwise validate concrete code examples where feasible.

Preserve the validation commands and results.

Distinguish a source-supported illustrative example from a documented or observed result.

Continue tracking the performance-related concern identified in Experiment 42.

Do not add defensive disclaimers merely to avoid making claims.

## 17. Editorial feedback preservation

Read the editorial feedback register from Experiment 44 and the original feedback from Experiments 35–43 where necessary.

Preserve the participant's cumulative editorial preferences, including:

- Natural Dutch language.
- Familiar developer terminology.
- Personal voice and enthusiasm.
- Pakkende titles and introductions.
- Concrete practical examples.
- Appropriate length and technical depth.
- Avoidance of obvious statements.
- Avoidance of unnecessary qualifications.
- Avoidance of formulaic AI-style contrasts.
- Avoidance of em dashes.
- Consistent writing quality through the conclusion.
- Bold introductions followed by a blank line.
- Relevant source references close to the associated information.
- Interesting articles rather than documentation.

Record new editorial observations separately from original participant feedback.

Never present analyst observations as participant feedback.

Do not convert this feedback into new Compose instructions during Experiment 45.

Prepare it for the consolidated editorial refinement planned for Experiment 46.

## 18. Participant involvement

Experiment 45 is primarily a technical experiment.

Do not require a full blind participant article review.

Evaluate evidence completeness, preservation, factual accuracy, source relevance and technical usefulness independently.

Do not claim that articles have received participant approval when no participant review has occurred.

Only pause for participant input if:

- An architectural or contract change requires approval.
- A required capability is unavailable.
- A significant unresolved decision prevents meaningful execution.

Otherwise, execute the experiment autonomously.

## 19. Prepare Experiment 46 inputs

An explicit deliverable of Experiment 45 is a collection of verified, information-rich Narrative outputs for the consolidated Compose refinement experiment.

For every subject, preserve:

- Original source evidence.
- Verified evidence inventory.
- Selected Idea.
- Exact Research output.
- Exact Synthesis output.
- Exact Narrative output.
- Actual structured Compose input.
- Source reference trace.
- Factual validation results.
- Original validation article.

Prefer the predetermined first validation run as the future primary Compose test input.

Preserve both repetitions and any failed cases.

Do not select future inputs based on the quality or attractiveness of the generated article.

Instead, verify that each Narrative input independently contains sufficient source-grounded material, useful practical examples and essential technical prerequisites.

If the predetermined input is insufficient, document the deficiency rather than silently replacing or editing it.

Create:

`experiment-46-input-manifest.json`

The manifest must identify every preserved input, file location, content hash, source references and validation status.

Create a separate readiness assessment describing whether the frozen inputs are suitable for controlled Compose comparisons.

Do not execute Experiment 46.

## 20. Success criteria

Classify the experiment as GO when:

- The root causes of the previously identified upstream information deficiencies are established.
- Research consistently preserves essential evidence and relevant authoritative source references.
- Synthesis retains the essential evidence required to understand and apply the selected idea.
- Meaningful practical examples and relevant commands or code survive the upstream pipeline.
- Material technical prerequisites are preserved.
- Every downstream validation subject receives sufficient relevant original source references.
- Relevant references survive Narrative and reach Compose.
- Generated articles contain relevant, correctly attributed source references.
- No material factual regressions are introduced.
- No fabricated sources or unsupported technical capabilities are introduced.
- Repeated runs provide reasonable evidence of consistency.
- Improvements are also demonstrated on the two held-out subjects.
- Output remains appropriately selective and format-agnostic.
- Verified, sufficiently complete Narrative inputs are available for Experiment 46.

Use explicit denominators and evidence-item counts when assessing completeness and retention.

Do not interpret these limited samples as statistically conclusive.

Classify the experiment as PARTIAL SUCCESS when meaningful improvements are demonstrated but one or more criteria remain unresolved.

Classify the experiment as NO-GO when the proposed changes produce no meaningful technical improvement or introduce material regressions.

Classify the experiment as BLOCKED when necessary runtime capabilities, source access, inputs or architectural limitations prevent meaningful completion.

A GO decision establishes technical readiness for the next editorial experiment, not final article-quality acceptance or authorization for production promotion.

## 21. Required artifacts

Preserve at least:

- `experiment-45.md`
- `experiment-45.log`
- `experiment-design.md`
- `execution-manifest.json`
- `root-cause-analysis.md`
- `information-inventory.md`
- `research-evaluation.md`
- `synthesis-evaluation.md`
- `information-preservation-analysis.md`
- `source-reference-analysis.md`
- `factual-evaluation.md`
- `architectural-findings.md`
- `editorial-feedback-register.md`
- `results-summary.md`
- `promotion-recommendation.md`
- `next-experiment-proposal.md`
- `experiment-46-input-manifest.json`
- `experiment-46-readiness.md`

Also preserve:

- Original source material and source URLs.
- Frozen Selected Idea inputs.
- All baseline and candidate prompts.
- Exact prompt diffs.
- Complete structured agent inputs and outputs.
- Original generated articles.
- Information-preservation traces.
- Code validation results.
- Build and regression test results.
- Exact frozen Narrative and Compose configurations.

Follow existing repository artifact conventions.

If a phase is skipped, preserve the reason and supporting findings in its corresponding report.

## 22. Final report

Provide a final report in Dutch covering:

1. Executive summary.
2. GO, PARTIAL SUCCESS, NO-GO or BLOCKED decision.
3. Root causes of upstream information loss.
4. Research findings and exact prompt changes, if any.
5. Synthesis findings and exact prompt changes, if any.
6. Architectural findings.
7. Information preservation per pipeline stage.
8. Source reference completeness and retention.
9. Practical example and code completeness.
10. Factual integrity.
11. Consistency across repeated generations.
12. Results for both held-out subjects.
13. Remaining deficiencies.
14. Readiness for Experiment 46.
15. Production promotion recommendation.

Explicitly answer:

- Why were original source references missing in previous experiments?
- Was the root cause Research, Synthesis or architectural filtering?
- Does Research now collect sufficient relevant evidence?
- Does Synthesis preserve the required information?
- Do concrete examples and prerequisites reach Compose?
- Do all subjects receive sufficiently useful source references?
- Are any remaining deficiencies attributable to Compose?
- Can Research, Synthesis and Narrative now be frozen for subsequent experiments?
- Are the prepared Narrative inputs suitable for consolidated editorial refinement?
- Can Experiment 46 focus exclusively on Compose?

## 23. Constraints

- Modify only isolated experimental Research or Synthesis prompts when justified by the diagnosis.
- Evaluate changes to Research and Synthesis independently.
- Do not modify production prompts.
- Do not modify Idea, Narrative or Compose prompts.
- Do not modify production architecture, orchestration or agent contracts.
- Do not modify the LinkedIn Compose configuration.
- Do not add a questionnaire application.
- Do not fabricate facts, sources, experimental results or participant feedback.
- Do not perform uncontrolled prompt-tuning iterations.
- Do not start Experiment 46.
- Do not promote any prompts to production.
- Preserve all previous experiment artifacts and unrelated repository changes.

Production promotion requires separate, explicit participant approval after end-to-end validation.

## 24. Delivery

After completing the experiment:

1. Verify that all required artifacts have been saved.
2. Verify that production prompts and application code remain unchanged.
3. Build the solution.
4. Execute the relevant regression tests.
5. Save the experiment prompt and execution log in `C:\Workspaces\codex\Compose`, if accessible.
6. Verify the Experiment 46 input manifest and associated artifacts.
7. Commit only Experiment 45 artifacts.
8. Push the commit to the main branch.
9. Verify that the commit is available on the remote repository.

Commit message:

`experiment: evaluate upstream source and evidence preservation in experiment 45`

If the Codex experiment workspace is unavailable, preserve the prompt and log in the experiment artifact directory and report the limitation.

Report:

- Final commit hash.
- Artifact locations.
- Executed model calls.
- Build results.
- Regression test results.
- Experimental decision.
- Selected experimental prompt configurations.
- Readiness for Experiment 46.

Do not claim successful delivery before verifying the remote commit.

Begin with preflight and historical root-cause analysis. Proceed autonomously with the technically justified experimental phases.

The intended outcome is to conclude upstream information-preservation research where the evidence supports doing so and prepare a reliable foundation for the consolidated editorial refinement of Compose in Experiment 46.
