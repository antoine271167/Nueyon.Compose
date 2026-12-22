
# Nuëyon.Compose — Experiment 39
## Pipeline Value Analysis

### 1. Objective

Investigate the actual editorial value contributed by each stage of the Nuëyon.Compose content generation pipeline.

Instead of assuming that the existing architecture is optimal, establish a high-quality direct-generation baseline and incrementally introduce pipeline stages.

Determine whether each additional stage improves, preserves or degrades editorial quality.

The objective is to identify the simplest architecture capable of producing factually reliable, engaging and publication-quality content.

This is an exploratory architectural experiment, not a production refactoring experiment.

### 2. Workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local repository:

`C:\Workspaces\Nueyon.Compose`

Previous experiments:

- `PromptExperiments/Editorial/experiment-35-editorial-quality-discovery`
- `PromptExperiments/Editorial/experiment-36-editorial-reference-discovery`
- `PromptExperiments/Editorial/experiment-37-editorial-quality-gap-analysis`
- `PromptExperiments/Editorial/experiment-38-research-for-editorial-substance`

Experiment directory:

`PromptExperiments/Editorial/experiment-39-pipeline-value-analysis`

Use this directory as the authoritative location for all Experiment 39 artifacts.

### 3. Background

The current production pipeline is:

Idea → Research → Synthesis → Narrative → Compose

Experiments 35 and 36 established the participant's editorial preferences and three approved reference articles.

Experiment 36 demonstrated that direct generation using an editorial profile produced significantly more appealing articles than the existing production pipeline.

Experiment 37 identified substantial information loss throughout the pipeline.

Experiment 38 demonstrated that Research could retain additional explanatory evidence, but that Synthesis subsequently removed much of this information.

The participant considered all evaluated Experiment 38 articles insufficient:

- Too short to be useful.
- Impersonal and uninteresting.
- Insufficiently explanatory.
- Unnatural technical terminology.
- Insufficient practical relevance.
- Far below the quality of the approved reference articles.

These findings justify investigating the architecture itself rather than continuing to assume that incremental optimization of every existing agent is the best approach.

### 4. Research questions

Investigate:

1. Can direct generation reproduce the editorial quality achieved in Experiment 36 without participant-guided refinement?
2. Does Research improve the quality of an article compared with direct generation?
3. Does Synthesis improve editorial selection or remove valuable information?
4. Does Narrative improve story development or unnecessarily restrict the writer?
5. Does the existing Compose approach provide sufficient editorial freedom?
6. Which information and editorial guidance does a writer actually require?
7. Which pipeline stages appear to contribute meaningful editorial value?
8. Could a simpler architecture produce better results?

Do not assume that any existing agent must be preserved, modified or removed.

### 5. Preparation

Before executing model calls:

- Verify repository and workspace access.
- Inspect the Git working tree.
- Record the current production commit.
- Verify SDK and model availability.
- Preserve unrelated working-tree changes.
- Read the relevant Experiment 35–38 artifacts.
- Inspect the current production prompts and information contracts.
- Save these experiment instructions.
- Document environmental limitations.

Use GPT-6 Luna for the experimental generations if available.

If the requested model or execution environment is unavailable, report the limitation explicitly. Do not silently substitute another model.

### 6. Initial test case

Use only the C# file-based apps topic from Experiment 36.

Reuse:

- The original frozen source bundle.
- The original selected Idea.
- The approved reference article.
- The relevant participant feedback.
- Existing Research, Synthesis, Narrative and Compose outputs.
- The Experiment 38 Research candidate and production baseline.

Verify the frozen source hash.

Do not enrich the source bundle with information from later reference revisions.

The approved reference article is an evaluation target, not a generation input.

Do not select additional topics during this initial experiment.

### 7. Experimental Writer

Create one concise experimental Writer prompt.

The Writer replaces the existing Compose approach in conditions A through D.

Its purpose is to write a genuinely engaging, factually reliable and publication-quality article from the supplied material.

Derive the prompt from the validated editorial preferences of Experiment 35 and the approved editorial findings of Experiment 36.

The Writer should:

- Share an interesting discovery.
- Use natural, personal and approachable language.
- Create an accessible, inviting title.
- Start with a compelling bold introduction.
- Explain what the technology is, what it can do and why it matters.
- Use recognizable developer tasks and examples when supported by the supplied evidence.
- Explain important concepts and component relationships at an appropriate level.
- Express supported editorial opinions where useful.
- Include relevant source links when available.
- Mention material prerequisites, limitations and risks.
- Avoid unnecessary disclaimers.
- Avoid excessive implementation detail.
- Aim for approximately two to three minutes of reading.
- Encourage the reader to try the technology or explore it further.

Target audience:

Medior .NET, C# and Azure developers and DevOps engineers, with or without AI experience.

Write the articles in Dutch, while preserving familiar English technical terminology when that is more natural.

The Writer must not fabricate facts, personal experiences, tests, outcomes or sources.

However, do not impose the existing Compose semantic firewall in its current restrictive form.

Allow the Writer to develop a useful explanation, exercise editorial judgment and express reasonable source-grounded interpretations.

Distinguish between unsupported factual claims and legitimate editorial interpretation.

Do not turn this prompt into a rigid article template or an excessively long collection of rules.

Develop one Writer prompt and freeze it before the comparative generations.

Use exactly the same Writer system prompt, article request, model configuration and factual boundaries in conditions A through D. Only the supplied information packet may differ.

### 8. Experimental conditions

#### Condition A — Direct generation

Frozen source bundle → Writer

Provide the complete original frozen source bundle directly to the Writer, together with the editorial objective.

Do not execute Idea, Research, Synthesis or Narrative.

Do not provide the previous narrowly selected Idea as a mandatory editorial angle.

This condition establishes the direct-generation quality baseline.

#### Condition B — Research

Frozen source bundle + selected Idea → Research → Writer

Use the frozen Research candidate from Experiment 38.

Provide the transferable Research evidence to the Writer.

Record exactly which Research sections and source references are transferred.

Do not silently reintroduce information omitted by Research.

#### Condition C — Research + Synthesis

Frozen source bundle + selected Idea → Research → Synthesis → Writer

Reuse the exact Research output generated for condition B.

Execute the unchanged production Synthesis Agent.

Provide the resulting Synthesis output to the same Writer.

This isolates the effect of replacing the Research evidence packet with its synthesized representation.

#### Condition D — Research + Synthesis + Narrative

Frozen source bundle + selected Idea → Research → Synthesis → Narrative → Writer

Reuse the exact Synthesis output generated for condition C.

Execute the unchanged production Narrative Agent.

Provide the resulting Narrative output to the same Writer.

This investigates whether Narrative adds useful story development or restricts the available editorial substance.

#### Condition E — Production benchmark

Idea → Research → Synthesis → Narrative → Compose

Reuse the predetermined C# file-based apps production baseline from Experiment 38, repetition 1.

Do not generate another production article unless existing artifacts are insufficient for comparison.

Condition E is a historical production benchmark.

Differences between E and the experimental conditions may arise from the Writer prompt, Research candidate, editorial guidance and other architectural differences.

Do not treat this comparison as an isolated measurement of Compose quality.

### 9. Experimental integrity

Keep the comparison practical but meaningful.

- Use the same frozen source evidence throughout.
- Use the same model for A through D and the new upstream generations.
- Use identical Writer configurations.
- Use fresh, independent model sessions.
- Do not provide previous article outputs or participant feedback as conversation history.
- Reuse the exact upstream outputs between B, C and D.
- Preserve the original generated articles.
- Do not silently improve individual articles.
- Preserve the exact input supplied to every agent.
- Do not provide the Writer with hidden access to original sources in B, C or D.
- Fact-check all articles against the complete original source bundle after generation.

Condition A gives the Writer access to the full source bundle, whereas B through D introduce progressively transformed information and the influence of a selected Idea.

Therefore, differences between A and B cannot be attributed exclusively to Research. Treat this as a comparison of alternative generation approaches.

The B-to-C and C-to-D comparisons provide more direct evidence of the effect of the additional information transformation.

Single generations do not establish repeatability or definitive causality.

### 10. Phase 1 — Establish the quality baseline

Execute condition A first.

Before presenting the article:

- Verify factual integrity.
- Compare its editorial characteristics with the approved reference article.
- Confirm that it is sufficiently substantial to stand alone.
- Preserve the original generation and all execution artifacts.

Present the complete article to Antoine.

Ask whether the article meets the editorial quality target established in Experiment 36.

Do not ask only whether it is better than the existing production article.

Require explicit confirmation that it is genuinely a good article.

If Antoine considers condition A insufficient:

- Investigate the reasons.
- Review the Writer prompt.
- Revise the Writer prompt only if justified.
- Preserve the unsuccessful generation.
- Generate a new direct baseline.

Allow a maximum of two Writer prompt revisions after the initial attempt.

If acceptable quality cannot be achieved, stop the comparative experiment and report the findings.

Do not continue generating conditions B, C and D with an inadequate Writer.

Once Antoine approves condition A, freeze the successful Writer prompt and configuration.

### 11. Phase 2 — Incremental pipeline comparison

After approval of condition A:

1. Execute Research once.
2. Generate condition B using that Research output.
3. Execute Synthesis once using the same Research output.
4. Generate condition C using that Synthesis output.
5. Execute Narrative once using the same Synthesis output.
6. Generate condition D using that Narrative output.

Preserve all intermediate outputs.

Do not repeat upstream calls separately for each condition.

Do not modify Research, Synthesis or Narrative prompts during this phase.

The purpose is to investigate the editorial consequences of the existing transformations, not to improve them during the comparison.

### 12. Phase 3 — Factual evaluation

Evaluate every original generated article against the frozen source bundle.

Check for:

- Unsupported capabilities.
- Incorrect technical explanations.
- Fabricated examples or personal experiences.
- Invented execution results.
- Exaggerated benefits.
- Incorrect source references.
- Changed certainty.
- Missing material prerequisites or limitations.

Allow reasonable source-grounded explanatory judgments.

Do not penalize legitimate editorial interpretation merely because its exact wording is absent from the source.

Distinguish hypothetical illustrative applications from reported or measured outcomes.

Factual reliability remains a mandatory quality gate.

Do not silently repair factual defects before the editorial evaluation.

Record defects independently and do not recommend publication of factually unreliable articles.

### 13. Phase 4 — Editorial evaluation

Evaluate each article against the participant-approved Experiment 36 reference target.

Investigate:

- Discovery value.
- Reading enjoyment.
- Personal editorial voice.
- Clarity.
- Standalone explanatory substance.
- Practical relevance.
- Recognizable examples.
- Appropriate technical depth.
- Natural terminology.
- Useful source references.
- Reading effort.
- Enthusiasm.
- Publication readiness.

Do not equate correctness with editorial excellence.

Do not equate article length with quality.

Do not introduce a numerical scoring framework or automated editorial judge.

### 14. Interactive participant evaluation

Conduct a concise editorial evaluation in Dutch.

Condition A will already have been evaluated during baseline establishment.

Present conditions B, C and D with neutral identifiers and randomized presentation order.

Do not disclose which pipeline stages generated each article before the participant has evaluated them.

Keep formatting consistent.

Ask one question at a time.

Focus on two fundamental questions:

- Vind je dit een goed artikel dat je zou willen publiceren?
- Wat maakt dit artikel beter of slechter dan de andere artikelen?

Allow Antoine to reject all articles.

Never interpret the least bad article as a good article.

Distinguish explicitly between:

- Relative preference.
- Absolute editorial quality.
- Publication approval.

Record actual feedback and concrete reasons.

Do not substitute AI judgment for participant judgment.

Do not rewrite the experimental articles during the evaluation.

After completing the evaluation, reveal the generation conditions and discuss the observed differences.

### 15. Phase 5 — Information traceability

Trace the information available to the Writer in each condition.

Investigate the preservation or loss of:

- Core technological capability.
- Practical relevance.
- Recognizable developer tasks.
- Explanatory examples.
- Component relationships.
- Source provenance.
- Material prerequisites.
- Supported interpretations.
- Editorial opportunities.

For each additional pipeline stage, determine whether it:

- Adds useful information or organization.
- Clarifies the subject.
- Improves editorial focus.
- Removes irrelevant detail.
- Removes valuable explanatory substance.
- Restricts editorial opportunities.
- Introduces factual defects.

Distinguish information loss from legitimate editorial selection.

Use concrete artifacts and text fragments as evidence.

### 16. Phase 6 — Architectural assessment

Evaluate the contribution of the different stages.

Consider:

- Whether Research provides a worthwhile curated evidence base.
- Whether Synthesis adds value beyond Research.
- Whether Narrative provides meaningful story development.
- Whether the Writer can handle responsibilities currently distributed across multiple agents.
- Whether the current Compose restrictions unnecessarily limit editorial quality.
- Whether editorial intent should be propagated independently of output format.
- Whether factual verification could be performed as a separate responsibility after article generation.

Consider a possible alternative architecture:

Idea → Research → Writer → Fact Checker → Editor

Treat this only as a hypothesis for future investigation.

Do not implement this architecture.

Do not conclude that an agent is redundant solely because one generated article is worse.

Identify which findings are established, which are indicative and which require additional validation.

### 17. Execution budget

Keep this experiment deliberately small.

Initial successful comparison:

- One approved direct Writer baseline.
- Three additional Writer generations.
- One Research execution.
- One Synthesis execution.
- One Narrative execution.
- One reused historical production benchmark.

This requires seven new generation-stage executions if the first direct baseline succeeds, excluding any calls made by existing validation or retry mechanisms.

Additional direct-baseline attempts are allowed only within the limit specified in Phase 1.

Do not execute additional topics, repetitions or prompt variants without explicit authorization.

If meaningful differences emerge, propose a subsequent validation experiment.

### 18. Decision criteria

A successful experiment does not require the existing pipeline to outperform direct generation.

The experiment succeeds when:

- An acceptable direct-generation baseline has been established.
- The incremental conditions have been compared.
- Factual integrity has been evaluated.
- Antoine has evaluated the editorial quality.
- Significant differences have been traced to available information and transformations.
- The potential value of individual pipeline stages has been documented.
- A justified architectural recommendation has been produced.

Possible findings include:

- Research adds editorial value.
- Synthesis improves or degrades editorial selection.
- Narrative improves or restricts story development.
- Direct generation remains stronger.
- The Writer requires additional evidence or editorial context.
- The evidence is insufficient to identify a preferred architecture.

Do not promote production changes based on this single-topic exploratory experiment.

### 19. Experiment artifacts

Create and maintain:

```text
PromptExperiments/Editorial/
  experiment-39-pipeline-value-analysis/
    experiment-39-prompt.md
    experiment-39.log
    experiment-39.md
    test-plan.md
    editorial-profile.md
    writer-prompt.md
    factual-evaluation.md
    editorial-evaluation.md
    participant-feedback.md
    information-traceability.md
    architecture-assessment.md
    next-experiment-proposal.md
    inputs/
    prompts/
    conditions/
      A-direct/
      B-research/
      C-synthesis/
      D-narrative/
      E-production-benchmark/
    presentation/
```

Preserve:

- Exact prompts.
- Model configuration.
- Source references and hashes.
- Intermediate agent inputs and outputs.
- Original articles.
- Unsuccessful direct-baseline revisions.
- Participant feedback.
- Evaluation results.
- Execution timings and available metadata.
- Architectural findings.
- Final recommendations.

Reference existing Experiment 36–38 artifacts where appropriate rather than unnecessarily duplicating them.

Persist progress incrementally.

Keep the chronological log readable and sufficient to resume after an interruption.

Do not fabricate unavailable telemetry.

### 20. Production boundaries

Do not:

- Modify production agent prompts.
- Modify application source code.
- Change production information contracts.
- Remove existing agents.
- Refactor the production architecture.
- Implement Fact Checker or Editor agents.
- Introduce an automated editorial judge.
- Build an evaluation application.
- Modify previous experiment artifacts.
- Start Experiment 40.

Reuse existing execution infrastructure.

If isolated experimental tooling is required, keep it outside production application code.

### 21. Autonomy and progress

Execute preparation, prompt design, generation, technical analysis and artifact persistence autonomously.

Provide concise progress updates.

Request participant input when:

1. The direct-generation baseline is ready for approval.
2. The incremental article comparisons are ready.
3. The final conclusions require review.
4. A material environmental blocker prevents continuation.

Avoid lengthy questionnaires and repetitive evaluations.

### 22. Git delivery

After completion:

- Verify all experiment artifacts.
- Verify that production prompts, code and configuration remain unchanged.
- Verify that previous experiments remain unchanged.
- Check artifacts for credentials and sensitive material unsuitable for the public repository.
- Commit only Experiment 39 artifacts.
- Push to `main`.
- Verify the remote commit.
- Preserve unrelated changes and Git history.

Commit message:

`docs: complete experiment 39 pipeline value analysis`

### 23. Final report

Provide a concise final report in Dutch, while maintaining detailed experiment documentation in English.

Include:

1. Executive conclusion.
2. Quality of the direct-generation baseline.
3. Participant evaluation results.
4. Comparison of all conditions.
5. Observed contribution of each pipeline stage.
6. Factual integrity results.
7. Information loss or enrichment.
8. Architectural implications.
9. Remaining uncertainties.
10. Recommended next experiment.
11. Commit hash and artifact locations.

Prioritize actionable findings over extensive methodological reporting.

### 24. Guiding principle

The objective of Nuëyon.Compose is not to demonstrate that a multi-agent architecture works.

The objective is to consistently produce exceptional, factually reliable and engaging content.

Every agent must justify its existence through the value it contributes to that objective.

Do not optimize the desired editorial outcome to fit the existing architecture.

Optimize the architecture to achieve the desired editorial outcome.

**Begin Experiment 39.**
