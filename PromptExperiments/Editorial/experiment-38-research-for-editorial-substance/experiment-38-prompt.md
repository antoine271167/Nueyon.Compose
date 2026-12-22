# Nuëyon.Compose — Experiment 38

## Research for Editorial Substance

### 1. Objective

Investigate whether improving the explanatory value of Research output results in stronger editorial content throughout the Nuëyon.Compose pipeline.

The objective is to move Research beyond collecting sufficient evidence to substantiate a selected idea, towards preserving sufficient evidence to both substantiate and explain it.

Maintain factual integrity as a mandatory quality gate.

### 2. Workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local repository:

`C:\Workspaces\Nueyon.Compose`

Previous experiments:

```
PromptExperiments/Editorial/
  experiment-35-editorial-quality-discovery/
  experiment-36-editorial-reference-discovery/
  experiment-37-editorial-quality-gap-analysis/
```

Experiment directory:

```
PromptExperiments/Editorial/
  experiment-38-research-for-editorial-substance/
```

Use this directory as the authoritative location for all Experiment 38 artifacts.

Before starting:

- Verify repository and workspace access.
- Inspect the Git working tree.
- Record the current production commit.
- Verify SDK and model availability.
- Preserve unrelated working-tree changes.
- Save these experiment instructions.
- Report environmental limitations explicitly.

Do not modify production code to circumvent environmental restrictions.

### 3. Background

Nuëyon.Compose uses the following pipeline:

`Idea → Research → Synthesis → Narrative → Compose`

Experiment 35 established the participant's editorial preferences.

Experiment 36 produced three participant-approved reference articles and demonstrated a significant editorial quality gap between direct generation and the production pipeline.

Experiment 37 identified four important causes or supported hypotheses:

1. Editorial intent is absent as a stable selection input.
2. Evidence selection prioritizes proof of a narrow claim over explanatory sufficiency.
3. Exclusive information transfer between successive agents makes information loss difficult to recover.
4. Factual safeguards may unnecessarily restrict legitimate explanatory judgment.

Experiment 37 established that relevant practical examples were available in all three frozen source bundles but were omitted from Research's transferable evidence.

Synthesis subsequently removed additional explanatory context.

Experiment 38 addresses the earliest demonstrated evidence omission: Research.

### 4. Required preparation

Read the relevant artifacts from Experiments 35, 36 and 37, including:

- Validated editorial preferences.
- Approved reference articles.
- Final editorial findings.
- Frozen source bundles.
- Selected Ideas.
- Production Research outputs.
- Intermediate pipeline outputs.
- Information traceability matrices.
- Root cause analysis.
- Architecture analysis.
- Experiment 38 proposal.

Inspect the current Research system and user prompts, validation mechanisms and information contract.

Verify whether the current production implementation differs from the implementation used during Experiment 36.

Document any relevant differences before commencing model runs.

### 5. Hypothesis

Research outputs that preserve sufficient source-grounded explanatory information, in addition to supporting evidence, will enable downstream agents to produce more meaningful and professionally relevant stories without compromising factual correctness.

The guiding principle is:

> Research should preserve sufficient source-grounded evidence to explain the selected idea, not merely to substantiate it.

Treat this as a hypothesis requiring experimental validation.

### 6. Primary intervention

Develop one experimental Research prompt candidate.

The candidate should encourage Research to preserve relevant information that enables downstream agents to understand and explain:

- What the subject or technology is.
- What it can do.
- Why it is relevant.
- How its important components interact.
- How it can be applied in practice.
- A relevant, recognizable application example when supported by the sources.
- Source provenance.
- Material prerequisites, limitations and risks.

These are potential information needs, not a mandatory checklist.

Research must exercise judgment about which information is relevant to the selected Idea.

The intervention must not:

- Turn Research into an article writer.
- Introduce format-specific instructions.
- Require examples when the source provides no appropriate example.
- Invent practical examples, outcomes or personal experiences.
- Encourage exhaustive information collection.
- Relax factual-integrity requirements.
- Introduce unnecessary caveats.
- Prescribe a particular final article structure.

Preserve a clear distinction between:

- Documented facts.
- Source-supported illustrative scenarios.
- Interpretations.
- Measured or demonstrated outcomes.
- Material uncertainties.

Ensure that relevant explanatory information and source provenance are retained in the existing Research output sections that are actually transferred to Synthesis.

Preserve the existing output contract.

### 7. Prompt design principles

Keep the candidate prompt concise, generic and applicable beyond technology showcase articles.

Do not optimize the prompt specifically for the three experimental topics.

Avoid adding numerous examples, topic-specific rules or overlapping instructions.

Review existing Research instructions for contradictions with the proposed intervention.

Prefer replacing conflicting instructions over accumulating additional rules.

Document:

- The original instructions.
- The proposed changes.
- The rationale for each change.
- Expected behavioral differences.
- Potential regressions.

Freeze the candidate prompt before executing the comparison.

Do not modify the candidate between runs.

### 8. Experimental conditions

Use two conditions:

| Condition     | Research                  | Synthesis  | Narrative  | Compose    |
| ------------- | ------------------------- | ---------- | ---------- | ---------- |
| A — Baseline  | Current production prompt | Production | Production | Production |
| B — Candidate | Experimental prompt       | Production | Production | Production |

Keep all other relevant variables identical:

- Frozen source evidence.
- Selected Idea.
- Model and provider.
- Model configuration.
- Agent configuration.
- Validation and retry policies.
- Output contracts.
- Downstream prompts.
- Composition format.

Use the Article composition format for all final comparisons.

Reuse the exact selected Ideas from Experiment 36.

Do not execute the Idea Agent again.

Do not introduce the Experiment 35 or 36 editorial profile as an additional model input unless it was already part of the production condition.

The sole experimental intervention is the Research prompt change.

### 9. Test cases

Reuse the three frozen test cases from Experiment 36:

| Topic    | Subject            |
| -------- | ------------------ |
| Topic 01 | IDecisionClient    |
| Topic 02 | Aspire and Mermaid |
| Topic 03 | C# file-based apps |

Use their original frozen source bundles and selected Ideas.

Verify source hashes before execution.

Do not enrich the sources with information from the subsequently refined reference articles.

The approved reference articles are evaluation references, not generation inputs.

### 10. Execution strategy

Perform two independent runs per condition per topic.

Total:

- Six baseline runs.
- Six candidate runs.
- Twelve Research → Synthesis → Narrative → Compose executions.

Interleave baseline and candidate runs to reduce execution-order effects.

Do not reuse Experiment 36 production outputs as the sole baseline.

Use fresh sessions and avoid passing previous generation or interview history to the agents.

Capture, where technically available:

- Exact input artifacts.
- Rendered prompts.
- Raw model responses.
- Research outputs.
- Synthesis outputs.
- Narrative outputs.
- Final articles.
- Validation results.
- Retry information.
- Model identifiers.
- Token usage.
- Execution times.
- Errors and finish metadata.

If specific telemetry is unavailable, document the limitation.

Do not reconstruct missing telemetry and present it as actual captured data.

### 11. Research-level evaluation

Evaluate Research outputs before considering final article quality.

Investigate whether the candidate:

- Preserves relevant explanatory substance.
- Retains useful source-grounded examples.
- Supplies sufficient practical context.
- Retains source references.
- Preserves material prerequisites and limitations.
- Respects the selected Idea.
- Avoids unsupported interpretations.
- Avoids excessive information collection.
- Provides information that is useful to downstream agents.

Pay particular attention to the previously identified omissions:

| Topic              | Previously missing explanatory information                   |
| ------------------ | ------------------------------------------------------------ |
| IDecisionClient    | Practical support-ticket classification example              |
| Aspire and Mermaid | Recognizable application topology and developer workflow     |
| C# file-based apps | Practical JSON-processing example and execution instructions |

These are diagnostic checkpoints, not instructions to force specific content into the output.

Evaluate semantic preservation rather than keyword matching.

### 12. Downstream information traceability

Trace the newly retained explanatory information through:

`Research → Synthesis → Narrative → Compose`

Create traceability matrices for each topic and condition.

Determine:

- Which information Research preserves.
- Which information Synthesis retains or removes.
- Which information Narrative develops.
- Which information reaches the final article.
- Which information is lost despite being available upstream.

Distinguish between appropriate editorial selection and harmful information loss.

Do not automatically classify every omission as a defect.

If Research improves but Synthesis removes the relevant information, document this as a downstream limitation rather than a failure of Research alone.

Do not modify downstream agents during this experiment.

### 13. Factual quality evaluation

Evaluate factual integrity separately from editorial quality.

Verify material claims against the frozen evidence.

Check for:

- Unsupported capabilities.
- Invented examples or execution results.
- Fabricated personal experiences.
- Incorrect technical relationships.
- Exaggerated benefits.
- Changed certainty.
- Incorrect attribution.
- Missing material prerequisites or limitations.

A material factual regression is a mandatory failure condition.

Do not penalize the removal of irrelevant disclaimers when the remaining claims are correctly scoped.

### 14. Editorial quality evaluation

Use the approved Experiment 36 reference articles and validated editorial findings as the evaluation framework.

Investigate whether the final articles demonstrate:

- Greater discovery value.
- Better standalone readability.
- Sufficient explanatory context.
- Practical relevance.
- Recognizable examples.
- Appropriate technical depth.
- Natural progression.
- Useful source references.
- Appropriate factual boundaries.
- Reader interest and enthusiasm.

Do not equate increased article length with improved quality.

The objective is **more valuable substance, not more words**.

Do not introduce an automated editorial judge.

### 15. Interactive participant evaluation

After completing the technical analysis, involve Antoine in a concise editorial evaluation.

Conduct this evaluation in Dutch.

Present baseline and candidate articles using:

- Neutral identifiers.
- Randomized presentation order.
- Consistent language and formatting.
- No disclosure of generation conditions before evaluation.

Use a predetermined selection of matched runs for the participant review. Do not select only the strongest candidate outputs.

Keep the participant workload limited. Start with one matched baseline/candidate pair per topic, using the remaining repetitions for consistency checks.

Ask concise questions such as:

- Welk artikel lees je het liefst?
- Welk artikel legt de technologie beter uit?
- Welk artikel biedt meer praktische waarde?
- Welk artikel maakt je enthousiaster?
- Zou je een van deze artikelen willen publiceren?
- Wat ontbreekt er nog?

Ask one question at a time and allow follow-up questions when necessary.

Record the participant's answers and reasoning.

Do not substitute model judgment for participant judgment.

Do not rewrite the experimental articles during the evaluation.

### 16. Decision criteria

Evaluate local Research success and end-to-end success separately.

#### GO

A GO decision requires:

- No material factual regression.
- Consistent improvement in relevant explanatory information at Research level.
- Improved explanatory substance reaching the final articles.
- Participant preference for the candidate on at least two of the three topics.
- No material editorial regression on the remaining topic.

#### PARTIAL SUCCESS

Use this outcome when:

- Research demonstrably improves.
- Factual integrity remains acceptable.
- Relevant information is subsequently lost in Synthesis, Narrative or Compose.
- End-to-end editorial improvement is insufficient.

Identify the earliest downstream limitation and recommend an appropriate follow-up experiment.

#### NO-GO

Use this outcome when:

- Material factual regressions occur.
- Research fails to retain relevant explanatory information consistently.
- The intervention primarily introduces unnecessary detail.
- Final editorial quality does not meaningfully improve and no clear downstream explanation exists.

#### INSUFFICIENT EVIDENCE

Use this outcome when environmental restrictions, inconsistent execution conditions or incomplete evidence prevent a reliable decision.

Do not force a GO or NO-GO decision when the evidence is insufficient.

### 17. Production promotion

Do not automatically promote the candidate based on improved Research outputs alone.

After the evaluation, present the findings and a justified promotion recommendation to Antoine.

Require explicit approval before modifying production prompts.

If the result is PARTIAL SUCCESS, preserve the candidate for a subsequent controlled experiment without promoting it automatically.

Do not start a Synthesis optimization experiment within Experiment 38.

### 18. Experiment artifacts

Use the following directory structure:

```
PromptExperiments/Editorial/
  experiment-38-research-for-editorial-substance/
    experiment-38-prompt.md
    experiment-38.log
    experiment-38.md
    hypothesis.md
    prompt-analysis.md
    test-plan.md
    research-evaluation.md
    downstream-traceability.md
    factual-evaluation.md
    editorial-evaluation.md
    participant-feedback.md
    promotion-recommendation.md
    prompts/
      baseline/
      candidate/
      prompt-diff.md
    topics/
      topic-01/
        input/
        baseline/
          run-001/
          run-002/
        candidate/
          run-001/
          run-002/
        traceability.md
        findings.md
      topic-02/
      topic-03/
```

Preserve:

- Exact experimental inputs.
- Baseline and candidate prompts.
- Raw and processed outputs.
- Execution metadata.
- Traceability findings.
- Factual evaluations.
- Editorial evaluations.
- Participant feedback.
- Final decisions.

Reuse references to earlier artifacts where appropriate rather than duplicating entire experiments.

Persist progress incrementally.

Keep the log concise, chronological and useful for resuming the experiment.

### 19. Experiment boundaries

Only Research prompt behavior may differ between the conditions.

Do not:

- Modify Idea.
- Modify Synthesis.
- Modify Narrative.
- Modify Compose.
- Modify application architecture.
- Change production information contracts.
- Introduce additional agents.
- Introduce an editorial judge.
- Build an evaluation application.
- Change experimental conditions during execution.
- Optimize for reproducing exact reference article wording.
- Start Experiment 39.

Use existing execution and experiment infrastructure wherever possible.

If isolated experiment tooling is necessary, keep it outside production application code and document its behavior.

### 20. Autonomy and progress

Execute preparation, prompt design, model runs, technical analysis and artifact persistence autonomously.

Provide concise progress updates at the following milestones:

1. Repository and historical artifacts verified.
2. Baseline Research prompt analyzed.
3. Candidate prompt and test plan frozen.
4. Model runs completed.
5. Research-level evaluation completed.
6. Downstream traceability completed.
7. Factual evaluation completed.
8. Participant evaluation started.
9. Final decision established.
10. Experiment artifacts verified and delivered.

Only request input when:

- A material blocker requires participant intervention.
- The interactive editorial evaluation begins.
- Production promotion requires approval.

### 21. Git delivery

After completing the experiment:

- Verify all experiment artifacts.
- Verify the repository state.
- Confirm that no unauthorized production changes remain.
- Verify that artifacts contain no credentials or other sensitive material unsuitable for the public repository.
- Commit only Experiment 38 artifacts, plus an explicitly approved production Research prompt change if applicable.
- Push to `main`.
- Verify the remote commit.
- Preserve unrelated working-tree changes and Git history.

Commit message:

```
docs: complete experiment 38 research for editorial substance
```

If an approved production prompt promotion is required, record it in a separate commit.

### 22. Final report

Provide a concise final report in Dutch, while maintaining detailed experiment documentation in English.

Include:

1. Executive conclusion.
2. Final decision: GO, PARTIAL SUCCESS, NO-GO or INSUFFICIENT EVIDENCE.
3. Research prompt changes and rationale.
4. Baseline-versus-candidate findings.
5. Factual quality results.
6. Information traceability results.
7. Editorial quality results.
8. Participant preferences.
9. Newly identified downstream limitations.
10. Production promotion recommendation.
11. Recommended next experiment.
12. Commit hashes and artifact locations.

Support significant conclusions with concrete evidence.

### 23. Guiding principle

Nuëyon.Compose should not merely produce factually correct statements.

It should produce factually reliable, engaging and professionally relevant stories that make the reader enthusiastic about discovering something new.

Research must provide the necessary building blocks to make that possible.

**Begin Experiment 38.**
