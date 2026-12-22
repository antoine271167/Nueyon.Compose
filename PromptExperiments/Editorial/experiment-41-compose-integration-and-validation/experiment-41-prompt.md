
# Nuëyon.Compose — Experiment 41
## Compose Integration & Validation

### 1. Objective

Integrate the successful editorial writing approach from Experiments 39 and 40 into an experimental version of the existing Compose Agent.

Validate the integrated approach using the actual Nuëyon.Compose implementation and Microsoft Agent Framework runtime.

Establish whether the improved writing instructions can be safely promoted to production while preserving factual reliability, architectural consistency and existing functionality.

Do not introduce a separate production Writer Agent.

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
- `PromptExperiments/Editorial/experiment-39-pipeline-value-analysis`
- `PromptExperiments/Editorial/experiment-40-writer-validation`

Experiment directory:

`PromptExperiments/Editorial/experiment-41-compose-integration-and-validation`

Use this directory as the authoritative location for all Experiment 41 artifacts.

### 3. Background

Experiment 40 compared the existing production Compose instructions with the experimental Writer from Experiment 39, using identical Narrative inputs.

The experimental Writer:

- Was preferred in all three primary participant comparisons.
- Produced two articles considered genuinely good.
- Improved explanatory substance, practical relevance and personal voice.
- Introduced no identified material factual regressions.

However, Experiment 40 had two significant methodological limitations:

1. Four production baseline articles were generated in English, whereas all experimental Writer articles were Dutch.
2. Generations used direct API calls rather than the production Microsoft Agent Framework runtime.

Experiment 41 must address these limitations.

The goal is not to redesign the successful Writer but to integrate and validate its principles within Compose.

### 4. Preparation

Before implementing or executing anything:

- Verify repository and workspace access.
- Inspect the Git working tree.
- Record the current production commit.
- Preserve unrelated working-tree changes.
- Verify the required .NET SDK.
- Verify GPT-6 Luna availability through the existing application configuration.
- Inspect all relevant Compose implementation classes.
- Inspect the Compose system and format-specific user prompts.
- Inspect the existing Compose input and output contracts.
- Inspect the Agent Framework execution path.
- Read the relevant Experiment 35–40 artifacts.
- Read the exact successful Writer prompt from Experiment 39.
- Review the integration recommendation from Experiment 40.
- Save these experiment instructions.

Run the existing solution build and relevant tests before introducing experimental changes.

Report environmental limitations explicitly.

Do not inspect, expose or persist credentials.

### 5. Hypothesis

The successful Writer approach can be integrated into the existing Compose Agent without introducing a separate writer component or changing the pipeline architecture.

A Compose Agent that exercises source-grounded editorial judgment, instead of merely transforming existing statements, will produce more engaging and useful articles while maintaining factual reliability.

This hypothesis must be validated in the real application runtime.

### 6. Architectural principles

Preserve the existing pipeline:

Idea → Research → Synthesis → Narrative → Compose

The following principles remain mandatory:

- Upstream agents remain format-agnostic.
- Compose handles format-specific presentation.
- Editorial intent is distinct from output format.
- Factual correctness is mandatory.
- Editorial quality is a first-class objective.
- Personal editorial preferences must not become universal production assumptions.
- Existing application contracts and functionality must remain compatible.

Distinguish three conceptual responsibilities within Compose.

#### A. Generic writing responsibilities

These apply independently of the intended publication format:

- Write clear, natural and meaningful content.
- Exercise editorial judgment.
- Explain supported facts and relationships.
- Preserve source attribution and certainty.
- Respect material factual boundaries.
- Distinguish documented facts from illustrative scenarios and opinions.
- Never fabricate events, personal experiences, tests or outcomes.

#### B. Editorial profile

These preferences may vary per audience, customer or content strategy:

- Audience.
- Language.
- Editorial purpose.
- Preferred voice and tone.
- Technical depth.
- Intended reading experience.
- Discovery value.
- Preferred terminology.
- Desired reader outcome.

#### C. Format-specific presentation

These requirements depend on the requested composition format:

- Article.
- LinkedIn Post.
- Future supported formats.

Examples include title presentation, introduction formatting, article structure, length guidance and format-specific conventions.

These conceptual responsibilities do not necessarily require new application classes, configuration schemas or prompt files.

Prefer the simplest compatible implementation.

### 7. Primary intervention

Develop one experimental Compose candidate for Article generation, derived from the validated Experiment 39 Writer approach.

Replace excessively restrictive Article writing instructions with a balanced editorial approach that permits:

- Meaningful explanations of supplied facts.
- Source-grounded editorial interpretations.
- Recognition of practical relevance.
- Hypothetical illustrative applications grounded in supplied information.
- Natural author perspective.
- Supported editorial opinions.
- Engaging narrative development.

Continue to prohibit:

- Unsupported factual claims.
- Invented technical capabilities.
- Fabricated personal experiences.
- Invented sources or references.
- Unsupported measured benefits.
- Incorrect technical relationships.
- Changes in factual certainty.
- Omission of material prerequisites, limitations or risks.

Do not simply remove all factual safeguards.

Replace prohibitions that unnecessarily restrict legitimate explanatory writing with precise factual-grounding instructions.

### 8. Prompt integration strategy

Inspect the existing Compose system and Article user prompts before deciding where the experimental changes belong.

Prefer minimal, coherent changes over adding additional layers of instructions.

Avoid contradictory or repetitive guidance.

Do not redesign the successful Writer's editorial behavior during this experiment.

Preserve its validated core principles.

When shared Compose system instructions conflict with the desired Article behavior:

- Identify and document the conflict.
- Prefer changes that remain isolated to the experimental Article condition.
- Do not silently change the behavior of LinkedIn Post.
- If a shared system-prompt revision is unavoidable, document its potential impact and require separate authorization before promoting it.

Do not hardcode the participant's entire editorial profile into a universal Compose system prompt.

For this experiment, supply the validated .NET technology-discovery profile through an experimental Article-specific instruction or an existing compatible input mechanism.

Do not introduce a new production editorial-profile configuration subsystem.

### 9. Editorial profile for the experiment

Use the approved findings from Experiments 35, 36, 39 and 40.

Target audience:

Medior .NET, C#, Azure developers and DevOps engineers, with or without AI experience.

Editorial objective:

Share professionally relevant technology discoveries that make readers enthusiastic about trying something new or learning more.

Expected article characteristics:

- Inviting, accessible title.
- Compelling bold introduction.
- Early communication of practical value.
- Natural, personal and approachable writing.
- Clear explanation of capabilities and relevant component relationships.
- Recognizable developer tasks.
- Practical examples when supported by the available material.
- Approximately two to three minutes of reading.
- Relevant source references when available.
- Supported editorial opinions.
- Selective, meaningful qualifications.
- A natural conclusion or invitation to explore further.

Pay attention to recent participant feedback:

- Avoid awkward translations of familiar technical terms.
- Avoid unnatural expressions such as “gekalibreerde zekerheid” when simpler wording communicates the meaning accurately.
- Avoid excessive use of contrastive constructions such as “niet ... maar ...”.
- Maintain a personal voice throughout the article, including the conclusion.
- Communicate practical relevance early.
- Do not fill the article with unnecessary disclaimers.

Treat these as editorial preferences, not rigid lexical prohibitions or mandatory structural formulas.

Do not accumulate additional rules for every individual participant correction.

### 10. Experimental conditions

Use two conditions.

#### Condition A — Production Compose

Use the unchanged production Compose implementation and its existing prompts.

Execute through the actual Microsoft Agent Framework runtime.

Supply a frozen Narrative and Article composition format.

Explicitly request Dutch output.

#### Condition B — Integrated Compose candidate

Use the same Compose implementation and Microsoft Agent Framework execution mechanism.

Replace only the experimental writing instructions necessary to integrate the successful Writer approach.

Supply the identical frozen Narrative and Article composition format.

Explicitly request Dutch output using the same language instruction as condition A.

Use the experimental editorial profile within the candidate writing instructions.

The intended treatment is the complete integrated writing approach, including its editorial guidance.

Do not claim to isolate editorial freedom from every individual profile element.

### 11. Runtime validation

Both conditions must use the real Compose Agent execution path.

Preserve:

- Existing agent initialization.
- Existing IChatClient configuration.
- Microsoft Agent Framework execution.
- Compose input and output contracts.
- Structured response handling.
- Applicable validation behavior.
- Existing dependency injection and service configuration.

Do not substitute direct API calls for Microsoft Agent Framework execution.

Do not mock the model responses.

Do not modify production application code merely to circumvent an environmental limitation.

If necessary, use a small isolated experiment runner or existing test harness to invoke Compose independently from the upstream workflow.

Such tooling must:

- Reuse the production Compose execution mechanism.
- Remain outside production application functionality.
- Avoid changes to production contracts.
- Be documented and preserved if necessary for reproducibility.

If actual Agent Framework execution cannot be performed, report the exact blocker and classify the experiment as incomplete.

### 12. Test cases

Reuse the six frozen Narrative inputs from Experiment 40.

Topics:

1. IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based apps.

Use both Narrative repetitions for each topic.

Verify input hashes against the Experiment 40 artifacts.

Do not regenerate upstream outputs.

Do not enrich Narrative inputs with:

- Research facts.
- Original sources.
- Missing examples.
- Additional source URLs.
- Information from approved reference articles.

The approved Experiment 36 articles remain editorial quality references, not generation inputs.

### 13. Experimental integrity

Keep the following identical:

- Narrative input.
- Model and provider.
- GPT-6 Luna configuration.
- Output format.
- Requested language.
- Application runtime.
- Response contracts.
- Session independence.
- Available factual context.

Only the experimental writing instructions may differ.

Use fresh sessions for every generation.

Do not pass previous participant feedback or article text as conversation history.

Ensure both conditions produce Dutch articles.

If either condition fails to follow the common language instruction:

- Preserve the original output.
- Record the failure.
- Apply only a predefined, identical retry policy if technically applicable.
- Do not silently translate or rewrite the article.

Freeze both prompt configurations before execution.

Do not modify the candidate between runs.

### 14. Execution strategy

For each of the six frozen Narrative inputs, execute both conditions.

Total:

- Six production Compose generations.
- Six integrated Compose candidate generations.
- Twelve Compose executions.
- Zero new upstream agent executions.

Interleave baseline and candidate executions.

Reuse historical Experiment 40 outputs as contextual benchmarks, not as the only control.

Capture:

- Exact input artifacts.
- Rendered prompts.
- Original structured Compose responses.
- Extracted articles.
- Model configuration.
- Execution times.
- Available token usage.
- Validation and retry information.
- Runtime errors.
- Finish metadata where available.

Do not fabricate unavailable telemetry.

### 15. Factual integrity evaluation

Evaluate every article against:

1. Its exact supplied Narrative.
2. The corresponding original frozen source bundle.

Distinguish:

- Explicitly supported facts.
- Legitimate explanatory interpretations.
- Grounded hypothetical examples.
- Additional factual claims unavailable in Narrative.
- Unsupported claims.
- Incorrect certainty or attribution.
- Invented experiences or outcomes.

Editorial interpretation may develop the meaning and relevance of supported information, but must not introduce new factual assertions without evidence.

Do not treat every hypothetical example as an unsupported claim.

Conversely, do not accept a factual addition merely because the original source bundle happens to support it when that evidence was unavailable to Compose.

Preserve material factual boundaries.

Do not penalize the removal of irrelevant disclaimers if the remaining claims are correctly scoped.

A material factual regression prevents production promotion.

### 16. Editorial quality evaluation

Evaluate both conditions using the validated editorial preferences.

Pay particular attention to:

- Quality of the title.
- Strength of the introduction.
- Early communication of practical value.
- Personal and natural writing.
- Standalone explanatory substance.
- Appropriate technical detail.
- Useful interpretation of supplied information.
- Familiar developer vocabulary.
- Repetition.
- Unnecessary qualifications.
- Formulaic or artificial phrasing.
- Natural transitions.
- Consistency of author voice.
- Quality of the conclusion.
- Enthusiasm and discovery value.
- Publication readiness.

Do not reward article length alone.

Distinguish insufficient source material from inadequate writing behavior.

Do not introduce an automated editorial judge.

### 17. Participant evaluation

Conduct a limited human editorial evaluation in Dutch.

Present one matched baseline/candidate pair per topic, using Narrative repetition 1.

Use repetition 2 for factual review and consistency analysis.

Present repetition 2 to the participant only if additional information is genuinely necessary.

For the three primary comparisons:

- Assign neutral article identifiers.
- Randomize presentation order independently per topic.
- Use identical formatting.
- Present complete, original articles.
- Do not disclose generation conditions before evaluation.
- Do not rewrite or improve individual articles.

Ask one question at a time.

Focus on:

1. Vind je een van deze artikelen daadwerkelijk goed genoeg om te publiceren?
2. Welk artikel lees je het liefst, en waarom?
3. Wat ontbreekt er nog?

Keep the evaluation concise.

Allow the participant to reject both articles.

Distinguish relative preference from absolute editorial quality.

Do not treat publication-quality approval as authorization to publish.

Record actual participant feedback.

Reveal the generation conditions only after the primary evaluation is complete.

### 18. Regression and compatibility checks

Investigate whether the integrated candidate preserves:

- Valid Compose response contracts.
- Existing Article composition support.
- Agent Framework compatibility.
- Existing error handling.
- Factual grounding.
- Production configuration compatibility.

Verify that LinkedIn Post prompts and execution behavior have not been changed.

Run all relevant existing unit and integration tests that are available.

Build the solution after any experimental implementation changes.

Preserve the project's incremental, compile-safe development approach.

Do not claim that LinkedIn editorial quality is validated merely because existing tests pass.

### 19. Decision criteria

#### GO

A GO recommendation requires:

- Successful execution through the actual Microsoft Agent Framework runtime.
- Comparable Dutch outputs for both conditions.
- No material factual regression.
- No recurring violations of the supplied information boundaries.
- Valid structured Compose responses.
- Successful relevant build and test results.
- Participant preference for the candidate on at least two of the three primary comparisons.
- At least two candidate articles judged genuinely good.
- No material editorial regression on the remaining topic.
- Supporting consistency evidence from the additional repetitions.
- No unauthorized impact on other composition formats.

A GO decision warrants proposing promotion of the integrated Article-specific writing approach.

#### PARTIAL SUCCESS

Use this outcome when:

- The candidate demonstrates meaningful editorial improvement.
- Factual reliability remains acceptable.
- Production runtime integration succeeds.
- Some quality goals remain unmet due to insufficient Narrative information, inconsistent writing quality or unresolved compatibility concerns.

Identify the remaining blocker precisely.

#### NO-GO

Use this outcome when:

- Material factual regressions occur.
- Production compatibility is broken.
- Integration introduces unacceptable regressions.
- Editorial quality fails to improve meaningfully.
- The successful Writer behavior cannot be reproduced within Compose.

#### INSUFFICIENT EVIDENCE

Use this outcome when:

- Real MAF execution is unavailable.
- Comparable language conditions cannot be established.
- Required evaluation evidence is incomplete.
- Environmental limitations prevent a reliable conclusion.

Do not force a GO decision.

### 20. Production promotion

Do not automatically promote the candidate.

If the experiment results in GO:

1. Present the findings and exact proposed production changes.
2. Explain the scope of the change.
3. Explain any unresolved risks or limitations.
4. Obtain explicit participant approval.
5. Apply only the approved Compose changes.
6. Verify that upstream agents remain unchanged.
7. Verify that LinkedIn Post is unaffected by unauthorized changes.
8. Build the solution.
9. Execute relevant tests.
10. Commit and push the approved changes.

Use a separate production commit:

`feat: improve article composition with validated editorial writing approach`

If shared Compose behavior requires further format-specific validation, do not automatically promote shared changes that could affect LinkedIn Post.

If promotion is not approved, preserve the experimental candidate in the experiment artifacts and leave production unchanged.

### 21. Experiment artifacts

Create and maintain:

```text
PromptExperiments/Editorial/
  experiment-41-compose-integration-and-validation/
    experiment-41-prompt.md
    experiment-41.log
    experiment-41.md
    integration-design.md
    editorial-profile.md
    prompt-analysis.md
    test-plan.md
    runtime-verification.md
    factual-evaluation.md
    editorial-evaluation.md
    participant-feedback.md
    regression-verification.md
    promotion-recommendation.md
    next-experiment-proposal.md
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
        findings.md
      topic-02/
      topic-03/
    presentation/
```

Preserve:

- Exact prompt configurations.
- Frozen Narrative inputs and hashes.
- Original model responses.
- Original articles.
- Microsoft Agent Framework execution evidence.
- Build and test results.
- Factual and editorial evaluations.
- Participant feedback.
- Integration decisions.
- Promotion status.

Persist progress incrementally.

Keep the chronological log readable and sufficient to resume after an interruption.

### 22. Experiment boundaries

Do not:

- Optimize Idea.
- Optimize Research.
- Optimize Synthesis.
- Optimize Narrative.
- Execute upstream agents again.
- Introduce a separate Writer Agent.
- Introduce Fact Checker or Editor agents.
- Introduce a new editorial-profile infrastructure.
- Modify LinkedIn-specific writing instructions.
- Change production information contracts.
- Redesign the workflow architecture.
- Introduce an automated editorial judge.
- Build an evaluation application.
- Modify previous experiment artifacts.
- Start Experiment 42.

Keep the intervention focused on integrating the validated writing approach into Compose.

### 23. Autonomy and progress

Execute preparation, candidate design, model runs, technical analysis and artifact persistence autonomously.

Provide concise progress updates at the following milestones:

1. Repository and existing build verified.
2. Compose integration design completed.
3. Baseline and candidate prompts frozen.
4. Actual MAF execution verified.
5. Twelve writing-stage executions completed.
6. Factual evaluation completed.
7. Participant evaluation started.
8. Compatibility and regression checks completed.
9. Final decision established.
10. Promotion recommendation and Git delivery completed.

Request participant input only when:

- A material blocker requires intervention.
- Human editorial evaluation begins.
- Production promotion requires explicit approval.

### 24. Git delivery

After completing the experiment:

- Verify all Experiment 41 artifacts.
- Verify that previous experiments remain unchanged.
- Verify that unrelated production files remain unchanged.
- Verify that artifacts contain no credentials or other sensitive material unsuitable for the public repository.
- Commit only Experiment 41 documentation and experiment artifacts.
- Push to main.
- Verify the remote commit.
- Preserve unrelated changes and Git history.

Commit message:

`docs: complete experiment 41 compose integration and validation`

Any explicitly approved production changes must be delivered in a separate commit.

### 25. Final report

Provide a concise final report in Dutch, while maintaining detailed experiment documentation in English.

Include:

1. Executive conclusion.
2. Final decision: GO, PARTIAL SUCCESS, NO-GO or INSUFFICIENT EVIDENCE.
3. Compose integration design.
4. Prompt changes and rationale.
5. Microsoft Agent Framework execution results.
6. Baseline-versus-candidate comparison.
7. Factual integrity results.
8. Editorial quality results.
9. Participant preferences and quality judgments.
10. Build, test and regression verification.
11. Remaining upstream limitations.
12. Production promotion recommendation and status.
13. Recommended next experiment.
14. Commit hashes and artifact locations.

Support significant findings with concrete evidence.

### 26. Guiding principle

Compose should be more than a semantic transformation layer.

It should be a capable, responsible writer that turns reliable narrative material into genuinely engaging content.

Factual reliability must enable trustworthy writing, not unnecessarily prevent useful editorial judgment.

The objective is to integrate the validated writing approach into Nuëyon.Compose without introducing unnecessary architectural complexity.

**Begin Experiment 41.**
