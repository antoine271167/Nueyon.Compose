
# Nuëyon.Compose — Experiment 42
## Editorial Language Refinement

### 1. Objective

Refine the successful integrated Compose candidate from Experiment 41 to achieve consistently natural, personal and publication-quality articles while maintaining factual reliability.

Address the remaining editorial weaknesses without reintroducing the restrictive writing behavior of the original production Compose prompts.

The objective is to validate a production-ready Article composition approach.

This is a focused refinement experiment, not a redesign of Compose or the pipeline architecture.

### 2. Workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local repository:

`C:\Workspaces\Nueyon.Compose`

Relevant previous experiments:

- `PromptExperiments/Editorial/experiment-35-editorial-quality-discovery`
- `PromptExperiments/Editorial/experiment-36-editorial-reference-discovery`
- `PromptExperiments/Editorial/experiment-37-editorial-quality-gap-analysis`
- `PromptExperiments/Editorial/experiment-38-research-for-editorial-substance`
- `PromptExperiments/Editorial/experiment-39-pipeline-value-analysis`
- `PromptExperiments/Editorial/experiment-40-writer-validation`
- `PromptExperiments/Editorial/experiment-41-compose-integration-and-validation`

Experiment directory:

`PromptExperiments/Editorial/experiment-42-editorial-language-refinement`

Use this directory as the authoritative location for all Experiment 42 artifacts.

### 3. Background

Experiment 41 successfully integrated the experimental Writer approach into the existing Compose Agent and validated it through the actual Microsoft Agent Framework runtime.

The integrated candidate:

- Was preferred in all three primary participant comparisons.
- Produced two nearly publication-quality articles.
- Produced one article judged good.
- Significantly outperformed the existing production Compose approach.
- Successfully completed all twelve structured Compose executions.

The remaining problems concern primarily:

- Unnatural Dutch expressions.
- Awkward translations of familiar technical terminology.
- Formulaic, AI-like sentence constructions.
- Less natural writing in the second half of articles.
- Inconsistent personal voice.
- Unnecessary qualifications.
- A potentially unsupported negative performance implication in one C# article.

Production promotion was therefore deferred.

Experiment 42 addresses these remaining weaknesses.

### 4. Preparation

Before executing model calls:

- Verify repository and workspace access.
- Inspect the Git working tree.
- Record the current production commit.
- Preserve unrelated working-tree changes.
- Verify the required .NET SDK.
- Verify GPT-6 Luna availability through the existing application configuration.
- Read the relevant editorial findings from Experiments 35, 36, 39, 40 and 41.
- Read the exact successful Experiment 41 candidate prompts.
- Inspect the participant feedback and factual evaluation from Experiment 41.
- Inspect the existing Compose execution mechanism.
- Save these experiment instructions.
- Run the appropriate baseline build and tests.

Distinguish existing build or test failures from experiment-induced regressions.

Report environmental limitations explicitly.

Do not expose or persist credentials.

### 5. Hypothesis

A small, coherent refinement of the Experiment 41 writing instructions can improve natural language, maintain a consistent personal voice and preserve factual boundaries without compromising the editorial freedom that made the Writer approach successful.

The candidate should require less manual language editing before publication while retaining sufficient explanatory substance.

### 6. Primary intervention

Develop one refined Compose candidate based on the exact frozen Experiment 41 candidate.

Focus on three areas.

#### A. Natural language

Write idiomatic, natural Dutch as used by experienced software developers communicating with their peers.

Prefer familiar technical vocabulary, including English terminology where that sounds more natural or is commonly used in professional discussions.

Avoid:

- Literal translations from English.
- Unnatural Dutch sentence structures.
- Artificially formal expressions.
- Unnecessarily abstract terminology.
- Awkward explanatory phrases.

Participant feedback includes:

| Less suitable | Preferred |
|---|---|
| Begrensde vraag | Gesloten vraag |
| Reikwijdte | Scope |
| Hypothetisch een klein hulpprogramma schrijven | Bijvoorbeeld, als je even snel een klein hulpprogramma wilt schrijven |
| Een laagdrempelige ontdekking | Een interessante optie of mogelijkheid |

Treat these examples as calibration of natural vocabulary, not a mandatory replacement dictionary.

The desired behavior is natural language selection in context.

#### B. Consistent editorial voice

Maintain an approachable, personal and engaging author perspective throughout the entire article.

Pay particular attention to the second half and conclusion.

Avoid gradually shifting from personal editorial writing into:

- Documentation-style prose.
- Abstract technical summaries.
- Repetitive factual statements.
- Generic conclusions.
- Formulaic AI-like transitions.

Use varied and natural sentence constructions.

Avoid habitual contrastive patterns such as:

- “Niet ... maar ...”
- “Het gaat niet om ... maar om ...”
- “Niet omdat ... maar omdat ...”

Do not prohibit legitimate contrasts when they communicate a meaningful technical distinction.

Prefer direct statements about what is useful rather than unnecessarily contrasting them with what is not claimed or supported.

The objective is a human-feeling reading experience, not artificial avoidance of specific words.

#### C. Factual precision

Preserve the distinction between:

- Documented facts.
- Supported explanatory interpretations.
- Hypothetical applications.
- Personal editorial assessments.
- Demonstrated or measured outcomes.

Allow natural hypothetical framing such as:

- “Stel dat je ...”
- “Bijvoorbeeld, als je ...”
- “Denk aan ...”

Do not require the writer to explicitly label every illustrative scenario as hypothetical.

However, never present an illustrative scenario as an actual observed event, experiment or personal experience.

Do not introduce unsupported positive or negative claims about:

- Performance.
- Speed.
- Productivity.
- Accuracy.
- Reliability.
- Comparative superiority.

The absence of evidence for a benefit does not establish that the benefit is absent.

When no performance claim is necessary to explain the technology, omit the corresponding disclaimer or comparison entirely.

Include qualifications only when they materially affect factual correctness, practical applicability or the reader's understanding.

### 7. Prompt design principles

Keep the intervention small.

Prefer improving existing instructions over appending new sections or numerous additional rules.

Do not:

- Rewrite the entire candidate from scratch.
- Introduce a blacklist of words.
- Add a mandatory article template.
- Require specific sentence patterns.
- Introduce arbitrary word-count rules.
- Reintroduce the old semantic firewall.
- Remove legitimate editorial freedom.
- Encourage superficial writing.
- Optimize specifically for the three test topics.

Preserve:

- The successful personal writing approach.
- Practical relevance.
- Explanatory substance.
- Accessible technical depth.
- Source grounding.
- Relevant source references where available.
- The desired two-to-three-minute reading experience.

Keep generic writing responsibilities separate from Dutch language and audience-specific editorial preferences.

Prefer placing language-specific refinements in the experimental Article guidance rather than universal system instructions.

Document the exact prompt changes and rationale.

Freeze the candidate before execution.

### 8. Experimental conditions

Use two conditions.

#### Condition A — Experiment 41 candidate

Use the exact frozen integrated Compose candidate from Experiment 41.

This is the experimental baseline.

Do not use the older production Compose prompts as the primary control.

#### Condition B — Refined Compose candidate

Use the Experiment 41 candidate with the limited editorial-language and factual-precision refinement.

Execute the same Compose implementation through Microsoft Agent Framework.

The aim is to determine whether the refinement improves an already substantially improved writing approach.

### 9. Test cases

Reuse the six frozen Narrative inputs from Experiments 40 and 41.

Topics:

1. IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based apps.

Use both Narrative repetitions for each topic.

Verify input hashes against previous experiment artifacts.

Do not regenerate upstream outputs.

Do not supply:

- Research outputs.
- Source bundles.
- Additional examples.
- Missing source links.
- Approved reference articles.
- Previous participant comments as generation history.

The approved reference articles remain evaluation targets only.

The original source bundles may be used for factual evaluation after generation.

### 10. Experimental integrity

Keep identical:

- Narrative inputs.
- GPT-6 Luna model and provider.
- Model configuration.
- Microsoft Agent Framework runtime.
- Compose execution mechanism.
- Article output format.
- Dutch output language.
- Editorial audience and purpose.
- Structured response contracts.
- Session independence.
- Available factual context.

Only the defined refinement may differ between the conditions.

Use fresh sessions for every generation.

Do not silently edit generated articles.

Do not modify the candidate between runs.

Do not use direct API generation as a replacement for the existing MAF execution path.

If the actual production execution mechanism cannot be used, report the limitation and stop or classify the experiment as incomplete.

### 11. Execution strategy

For each of the six frozen Narrative inputs, execute both conditions.

Total:

- Six Experiment 41 baseline generations.
- Six refined candidate generations.
- Twelve Compose executions.
- Zero upstream agent executions.

Interleave baseline and candidate executions.

Use fresh baseline generations rather than relying exclusively on historical Experiment 41 outputs.

Preserve historical outputs for contextual comparison.

Capture:

- Exact Narrative inputs.
- Rendered prompts.
- Prompt hashes.
- Structured Compose responses.
- Original articles.
- Available model metadata.
- Execution times.
- Validation and retry information.
- Runtime errors.

Do not fabricate unavailable telemetry.

### 12. Factual evaluation

Evaluate all generated articles against:

1. Their supplied Narrative input.
2. The corresponding original frozen source bundle.

Pay particular attention to whether the candidate:

- Introduces unsupported factual claims.
- Introduces unsupported positive or negative benefit comparisons.
- Treats hypothetical examples as demonstrated results.
- Fabricates personal experience.
- Changes factual certainty.
- Omits material prerequisites or limitations.
- Adds unnecessary defensive qualifications.

Specifically investigate whether the unsupported negative speed implication observed in Experiment 41 recurs.

Do not overfit the prompt to that exact sentence.

The general rule is that neither a positive nor a negative comparison may be asserted without sufficient evidence.

Do not penalize legitimate source-grounded explanatory interpretations.

Distinguish factual regression from an upstream information limitation.

A material factual regression prevents production promotion.

### 13. Editorial quality evaluation

Evaluate both conditions using the validated participant preferences.

Investigate:

| Quality dimension | Evaluation focus |
|---|---|
| Natural language | Idiomatic Dutch and readable sentence construction |
| Technical terminology | Familiar vocabulary appropriate to developers |
| Personal voice | Natural author perspective |
| Voice consistency | Quality throughout the entire article |
| Sentence variation | Reduction of formulaic contrastive patterns |
| Introduction | Early practical relevance and curiosity |
| Substance | Preservation of useful explanatory content |
| Concision | Removal of repetition and unnecessary qualifications |
| Conclusion | Natural, personal and useful ending |
| Publication readiness | Amount of manual editing still required |

Assess the first and second halves of each article separately when investigating voice consistency.

Do not reward the candidate solely for avoiding particular words or sentence patterns.

Do not reward verbosity.

The candidate must preserve the substance, clarity and engagement already achieved in Experiment 41.

Do not introduce an automated editorial judge.

### 14. Interactive participant evaluation

Conduct a limited human editorial evaluation in Dutch.

Present the matched baseline and candidate articles for repetition 1 of each topic.

Use repetition 2 for consistency review and factual evaluation.

Present additional articles to Antoine only when needed to resolve ambiguity.

Use:

- Neutral article identifiers.
- Independently randomized presentation order.
- Consistent formatting.
- Complete, original articles.
- Undisclosed generation conditions.

Do not expose the condition mapping in participant-visible preparation output.

Ask one question at a time.

Focus on:

1. Is een van deze artikelen geschikt om te publiceren?
2. Welk artikel klinkt het meest natuurlijk en persoonlijk?
3. Welke aanpassingen zouden nog nodig zijn?

Investigate the remaining language and style issues without repeating the extensive editorial questionnaire from Experiment 35.

Allow the participant to:

- Prefer either article.
- Consider both articles good.
- Reject both articles.
- Identify minor editorial corrections without rejecting the article.

Distinguish minor polishing from substantive rewriting.

Record whether the article:

- Is publication-ready.
- Requires only minor editorial corrections.
- Requires substantial rewriting.
- Is unusable.

Do not interpret the least bad article as a good article.

Do not rewrite experimental outputs during evaluation.

Reveal conditions after the primary evaluation is complete.

### 15. Decision criteria

#### GO

A GO recommendation requires:

- No material factual regression across the six candidate outputs.
- No unresolved unsupported performance or benefit claims.
- Consistent improvements in natural language or editorial voice.
- Preservation of the explanatory substance achieved in Experiment 41.
- Participant preference or equivalent acceptable quality on at least two of the three primary comparisons.
- At least two candidate articles judged publication-ready or requiring only minor editorial corrections.
- No substantive editorial regression on the remaining topic.
- Successful execution through the actual Microsoft Agent Framework runtime.
- Valid structured Compose outputs.
- Successful relevant build and regression checks.
- No unauthorized impact on other composition formats.

Minor language editing does not automatically prevent GO.

The objective is a reliable, usable production capability, not a guarantee of stylistic perfection in every generation.

#### PARTIAL SUCCESS

Use this outcome when:

- Meaningful editorial improvements are demonstrated.
- Factual integrity remains acceptable.
- Some important language or consistency problems remain.
- Missing upstream information prevents publication-quality results.

Identify which remaining issues genuinely justify further Compose refinement and which should be addressed upstream.

#### NO-GO

Use this outcome when:

- Material factual regressions occur.
- Explanatory quality deteriorates.
- The candidate becomes mechanical or overly restrictive.
- Articles become less engaging.
- The intervention merely changes vocabulary without meaningful editorial benefit.

#### INSUFFICIENT EVIDENCE

Use this outcome when technical restrictions, incomplete evaluations or inconsistent execution conditions prevent a reliable recommendation.

Do not force a positive or negative result.

### 16. Production integration and promotion

Do not automatically promote the candidate.

If the result is GO, prepare a minimal production integration proposal.

The proposal must preserve:

- Existing Compose Agent architecture.
- Existing input and output contracts.
- Format-agnostic upstream agents.
- Existing Article functionality.
- Existing LinkedIn Post behavior.

Pay particular attention to the shared Compose system prompt.

Experiment 41 used a shared system-prompt revision in an isolated Article experiment. Promoting it globally could affect LinkedIn Post.

An unchanged LinkedIn-specific prompt file alone does not demonstrate unchanged LinkedIn behavior.

Before promotion, establish a format-scoped approach that either:

- Preserves the existing shared instructions for LinkedIn Post; or
- Isolates the validated writing instructions to Article composition.

If this requires production code changes, describe the exact minimal implementation and obtain approval before modifying code.

Do not introduce a broader format-routing or editorial-profile architecture.

After explicit production promotion approval:

1. Apply only the approved changes.
2. Build the solution incrementally.
3. Run relevant Compose and CLI tests.
4. Verify unchanged upstream functionality.
5. Verify preservation of existing LinkedIn instructions and routing.
6. Record any pre-existing test failures separately.
7. Commit and push the production changes.

Use a separate production commit:

`feat: integrate validated editorial article composition`

If production promotion is not approved, retain the experimental candidate and leave production unchanged.

### 17. Experiment artifacts

Create and maintain:

```text
PromptExperiments/Editorial/
  experiment-42-editorial-language-refinement/
    experiment-42-prompt.md
    experiment-42.log
    experiment-42.md
    prompt-analysis.md
    test-plan.md
    language-evaluation.md
    voice-consistency-evaluation.md
    factual-evaluation.md
    editorial-evaluation.md
    participant-feedback.md
    runtime-verification.md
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

- Exact frozen prompts and inputs.
- Original model responses.
- Generated articles.
- Execution metadata.
- Factual evaluations.
- Actual participant feedback.
- Language and voice findings.
- Build and test results.
- Integration and promotion decisions.

Persist progress incrementally.

Keep the chronological log concise and sufficient to resume after an interruption.

Avoid unnecessarily duplicating previous experiment artifacts.

### 18. Experiment boundaries

Only the defined Compose refinement may differ between conditions.

Do not:

- Modify Idea, Research, Synthesis or Narrative.
- Execute upstream agents again.
- Introduce additional production agents.
- Introduce an automated editorial judge.
- Build an evaluation application.
- Introduce a new editorial-profile subsystem.
- Change LinkedIn-specific writing instructions.
- Modify previous experiment artifacts.
- Perform additional prompt optimization iterations.
- Start Experiment 43.

The intended scope is one focused candidate refinement.

If the result remains insufficient, recommend the next action based on the evidence rather than automatically beginning another Compose optimization cycle.

### 19. Autonomy and progress

Execute preparation, candidate design, model runs, technical analysis and artifact persistence autonomously.

Provide concise progress updates at the following milestones:

1. Repository and Experiment 41 baseline verified.
2. Refined candidate designed and frozen.
3. Actual MAF execution completed.
4. Factual and language evaluations completed.
5. Participant evaluation started.
6. Regression verification completed.
7. Final decision established.
8. Promotion recommendation and Git delivery completed.

Request participant input only when:

- A material blocker requires intervention.
- Human editorial evaluation begins.
- Production promotion requires explicit approval.

### 20. Git delivery

After completing the experiment:

- Verify all Experiment 42 artifacts.
- Verify that previous experiments remain unchanged.
- Verify preservation of unrelated production files.
- Check artifacts for credentials or sensitive material unsuitable for the public repository.
- Commit only Experiment 42 artifacts.
- Push to main.
- Verify the remote commit.
- Preserve unrelated changes and Git history.

Commit message:

`docs: complete experiment 42 editorial language refinement`

Any explicitly approved production changes must be delivered in a separate commit.

### 21. Final report

Provide a concise final report in Dutch, while maintaining detailed experiment documentation in English.

Include:

1. Executive conclusion.
2. Final decision: GO, PARTIAL SUCCESS, NO-GO or INSUFFICIENT EVIDENCE.
3. Exact prompt changes and rationale.
4. Language quality improvements.
5. Voice consistency findings.
6. Factual precision results.
7. Baseline-versus-candidate comparison.
8. Actual participant feedback.
9. Remaining editing requirements.
10. Microsoft Agent Framework execution results.
11. Build and regression verification.
12. Production promotion recommendation and status.
13. Remaining upstream limitations.
14. Recommended next experiment.
15. Commit hashes and artifact locations.

Support significant findings with concrete evidence.

### 22. Guiding principle

Do not optimize the Writer to obey an increasingly large collection of stylistic rules.

Optimize its ability to communicate reliable information naturally, personally and effectively.

The goal is not merely to avoid recognizably AI-generated phrasing.

The goal is to produce articles that developers genuinely enjoy reading and consider worth sharing.

**Begin Experiment 42.**