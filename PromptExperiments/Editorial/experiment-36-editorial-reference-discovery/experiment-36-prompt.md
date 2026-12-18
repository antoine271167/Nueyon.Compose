# Nuëyon.Compose — Experiment 36
## Editorial Reference Discovery

### 1. Objective

Develop three high-quality, participant-approved reference articles that establish a concrete editorial quality target for Nuëyon.Compose.

Build directly upon the validated findings of Experiment 35.

The objective is to discover and demonstrate editorial excellence before further optimizing individual agents.

### 2. Workspace

Repository: `antoine271167/Nueyon.Compose`

Branch: `main`

Local repository:

`C:\Workspaces\Nueyon.Compose`

Experiment 35:

`PromptExperiments/Editorial/experiment-35-editorial-quality-discovery`

Experiment 36:

`PromptExperiments/Editorial/experiment-36-editorial-reference-discovery`

Use the Experiment 36 directory as the authoritative location for all new experiment artifacts.

### 3. Preparation

Before starting:

- Verify repository and workspace access.
- Inspect the Git working tree.
- Read all Experiment 35 artifacts.
- Review the current production agent prompts and workflow.
- Derive an editorial profile from the validated Experiment 35 findings.
- Save the complete Experiment 36 instructions.
- Verify model availability and the ability to execute the existing pipeline without exposing credentials.
- Preserve all unrelated working-tree changes.

Report environmental limitations explicitly.

Do not modify production code or prompts to overcome environmental restrictions.

### 4. Topic selection

Research current technology developments relevant to:

- .NET and C# developers.
- Azure developers.
- DevOps engineers.
- Developers with and without AI experience.

Identify three distinct testcases:

1. Introduction to an interesting new technology.
2. Discovery of a lesser-known capability within an established technology.
3. A practical quick win for everyday development work.

Prioritize genuine discovery value, professional relevance, credible sources and practical applicability.

Avoid topics selected solely because they appeared in previous experiments.

Present a shortlist of suitable topics with a brief explanation of their discovery value. Let me select or approve the topics.

Start with one topic. Complete its full evaluation and refinement cycle before proceeding to the next.

### 5. Source preparation

For each approved topic:

- Collect reliable and preferably primary sources.
- Verify significant factual claims.
- Identify relevant capabilities, benefits, limitations and practical applications.
- Identify a recognizable everyday developer task.
- Record source URLs, publication dates and relevant evidence.
- Distinguish documented facts from editorial interpretations.
- Freeze the source bundle before generating article variants.

All generation conditions must use the same underlying source evidence.

Document unavoidable differences in input handling.

### 6. Generation conditions

Generate three initial articles for each topic.

#### Condition A — Direct baseline

Use a capable language model to generate a publishable technology article directly from the frozen source bundle.

Provide the intended audience and general article objective, but do not provide the detailed editorial preferences discovered in Experiment 35.

#### Condition B — Editorial reference candidate

Use the same model and configuration as Condition A.

Additionally provide the validated editorial profile derived from Experiment 35.

The desired article should:

- Share a worthwhile technological discovery.
- Use a personal, approachable and engaging editorial voice.
- Remain factually correct.
- Explain what the technology is, what it can do and why it matters.
- Include a recognizable developer-task example.
- Keep technical implementation details at an appropriate conceptual level.
- Aim for approximately two to three minutes of reading.
- Include substantiated opinions where useful.
- Mention material risks, workarounds and limitations.
- Generate enthusiasm to try the technology or explore it further.
- Never fabricate personal experiences, experiments or results.

Treat these as editorial preferences, not a rigid article template.

#### Condition C — Production pipeline

Generate an article using the existing Nuëyon.Compose production pipeline:

Idea → Research → Synthesis → Narrative → Compose

Use the current production prompts without modification.

Capture all intermediate agent outputs, final articles, execution logs, model configurations and relevant execution metadata.

If pipeline execution is blocked, continue with Conditions A and B and explicitly record Condition C as incomplete.

### 7. Experimental integrity

- Preserve the original generated variants.
- Record the exact prompts and model configurations.
- Use identical source evidence across conditions.
- Verify factual integrity separately from editorial quality.
- Do not silently improve individual initial variants.
- Randomize article presentation order for each topic.
- Use neutral article identifiers that do not reveal generation conditions.
- Persist the condition mapping separately.
- Do not reveal generation conditions until the initial human evaluation has been completed.

Differences between direct generation and pipeline generation are indicative. Do not attribute differences to individual agents without supporting evidence.

### 8. Interactive editorial evaluation

Conduct the evaluation as an adaptive interview in Dutch.

Ask one question at a time and wait for my response.

Present the articles in a readable form without exposing their generation conditions.

Investigate:

- Reading enjoyment.
- Curiosity and discovery value.
- Personal voice.
- Professional relevance.
- Clarity and accessibility.
- Narrative progression.
- Appropriate technical depth.
- Information density.
- Practical examples.
- Credibility.
- Enthusiasm.
- Willingness to publish or share.
- Reasons for losing interest.

Ask for concrete examples from the articles when useful.

Explore why particular passages work or fail.

Avoid leading questions.

Do not require numerical ratings unless they provide meaningful additional insight.

Distinguish between direct participant statements, observed preferences, interviewer interpretations and validated findings.

I am the primary editorial evaluator.

Do not substitute an AI judge for my editorial judgment.

### 9. Reference article refinement

After the initial evaluation:

- Reveal the generation conditions.
- Identify the strongest article or combination of editorial approaches.
- Refine the preferred article based on my feedback.
- Preserve every significant revision.
- Explain the editorial reasoning behind the revisions.
- Verify factual integrity after every revision.
- Present the revised article for further evaluation.

Continue until I explicitly approve the article as a publication-quality editorial reference.

Do not declare an article approved on my behalf.

Once the first topic is complete, proceed with the next approved topic.

### 10. Artifacts and directory structure

Create and maintain:

```text
PromptExperiments/Editorial/
  experiment-36-editorial-reference-discovery/
    experiment-36-prompt.md
    experiment-36.log
    experiment-36.md
    editorial-profile.md
    topics/
      topic-01/
        topic-selection.md
        sources.md
        generation-prompts/
        variants/
        condition-mapping.md
        pipeline/
        feedback.md
        revisions/
        reference-article.md
        editorial-rationale.md
      topic-02/
      topic-03/
```

Preserve:

- Source evidence.
- Generation prompts.
- Original articles.
- Pipeline outputs.
- Interview questions and answers.
- Editorial feedback.
- Rejected alternatives.
- Article revisions.
- Approved reference articles.
- Validated editorial findings.
- Unresolved questions.

Update the chronological experiment log after every completed interview exchange.

Maintain sufficient persisted context to resume the experiment in a new Work session without losing progress.

Use Dutch for the interactive interview and English for technical experiment documentation.

### 11. Final analysis

After evaluating all three topics, investigate:

- Which editorial preferences consistently contribute to article quality?
- Which preferences appear context-dependent?
- Which concrete writing techniques are effective?
- Which editorial approaches should be avoided?
- Does the Experiment 35 editorial profile improve direct generation?
- How does the current pipeline compare with the approved reference articles?
- Which quality gaps warrant further investigation?
- Which findings are validated and which remain hypotheses?

Do not prematurely recommend specific agent prompt modifications.

### 12. Experiment boundaries

This is an editorial discovery and reference-development experiment.

Do not:

- Modify production agent prompts.
- Modify application source code.
- Change the pipeline architecture.
- Build an evaluation application.
- Introduce an automated editorial judge.
- Start Experiment 37.
- Claim that personal editorial preferences represent independently validated audience preferences.

Preserve factual correctness as a mandatory quality gate.

### 13. Completion criteria

A fully completed experiment requires:

- Three approved technology topics.
- Three frozen source bundles.
- Nine initial article variants.
- Human editorial evaluation.
- Three explicitly approved reference articles.
- Documented editorial reasoning.
- A preliminary production pipeline comparison.
- A final experiment report.
- Verified persistence of all artifacts.

If environmental limitations prevent completion of a condition, explicitly document the incomplete scope.

Do not declare full completion unless all required criteria have been met.

Obtain my explicit approval of the final findings.

### 14. Git delivery

After final approval:

- Verify all experiment artifacts.
- Verify that production prompts and application code remain unchanged.
- Commit only Experiment 36 artifacts.
- Push to `main`.
- Verify the remote commit.
- Report the commit hash and artifact locations.

Commit message:

`docs: complete experiment 36 editorial reference discovery`

### 15. Start

Begin with workspace verification and a review of Experiment 35.

Research suitable current technology topics.

Present a concise shortlist with the discovery value of each topic.

Do not generate all nine articles upfront.

Proceed interactively, starting with the first approved topic.
