Nuëyon.Compose — Experiment 37
Editorial Quality Gap Analysis
1. Objective
Identify and explain the editorial quality gap between the current Nuëyon.Compose production pipeline and the participant-approved reference articles established in Experiment 36.

Determine where, how and why editorially valuable information is lost, weakened, distorted or insufficiently developed throughout the pipeline.

Evaluate whether the current agent responsibilities, production prompts, information contracts and workflow architecture adequately support the desired editorial outcome.

The objective is diagnosis, not optimization.

Use existing experiment artifacts. Do not execute new article generations or modify production prompts, application code or architecture.
2. Workspace
Repository: antoine271167/Nueyon.Compose

Branch: main

Local repository:

C:\Workspaces\Nueyon.Compose

Experiment 35:

PromptExperiments/Editorial/experiment-35-editorial-quality-discovery

Experiment 36:

PromptExperiments/Editorial/experiment-36-editorial-reference-discovery

Experiment 37:

PromptExperiments/Editorial/experiment-37-editorial-quality-gap-analysis

Use the Experiment 37 directory as the authoritative location for all new experiment artifacts.

Before starting:
- Verify repository and workspace access.
- Inspect the Git working tree.
- Verify the current repository revision.
- Preserve all unrelated working-tree changes.
- Save these experiment instructions.
- Report environmental limitations explicitly.
3. Background
Nuëyon.Compose currently uses the following content generation pipeline:

Idea → Research → Synthesis → Narrative → Compose

Previous experiments focused primarily on improving individual agents, factual fidelity, editorial fidelity and narrative development.

Experiment 35 established the participant's editorial preferences through a qualitative interview.

Experiment 36 translated these preferences into three participant-approved reference articles:
1. IDecisionClient.
2. Aspire and Mermaid.
3. C# file-based apps.
For all three topics, the participant preferred direct language-model generation with the Experiment 35 editorial profile over generation without that profile and over the existing production pipeline.

The production pipeline generated articles that were substantially shorter than the approved references and lacked sufficient standalone explanatory substance.

The reasons behind these differences have not yet been established.
4. Required inputs
Read and inspect:
Experiment 35
- Final report.
- Interview log.
- Validated editorial preferences.
Experiment 36
- Final report.
- Original editorial profile.
- Final editorial findings.
- Participant feedback.
- Frozen source bundles.
- Original A, B and C article variants.
- Approved reference articles.
- Editorial rationales.
- Article revision histories.
- Selected Idea outputs.
- Research outputs.
- Synthesis outputs.
- Narrative outputs.
- Compose outputs.
- Captured stage inputs.
- Production prompt snapshots.
- Available workflow logs and execution metadata.
Inspect the current production implementation, including:
- Agent system and user prompts.
- Agent responsibilities.
- Workflow orchestration.
- Input and output models.
- Information transfer between agents.
- Validation and retry mechanisms.
- Format selection and format-specific composition.
- Configuration that may influence editorial results.
Distinguish between the implementation used during Experiment 36 and the current repository implementation.

Do not silently combine evidence from different production revisions.
5. Research questions
Investigate the following questions:
1. What distinguishes the approved reference articles from the production pipeline articles?
2. Which editorially valuable information is available in the original sources?
3. At which stage does that information become unavailable, de-emphasized or distorted?
4. Is information intentionally excluded because of agent instructions?
5. Does an agent receive insufficient information from its predecessor?
6. Do upstream editorial decisions unnecessarily constrain downstream agents?
7. Do factual-integrity instructions contribute to excessive caution or defensive writing?
8. Does the workflow provide sufficient context for practical examples?
9. Does the workflow preserve discovery value and professional relevance?
10. Does Compose receive sufficient material to produce a standalone article?
11. Does each agent provide a meaningful contribution to the desired editorial outcome?
12. Are agent responsibilities and information contracts appropriate?
13. Could the existing architecture achieve the desired quality with targeted improvements, or is a broader architectural adjustment worth investigating?
These are research questions, not predetermined conclusions.
6. Phase 1 — Establish the editorial reference characteristics
Analyze each approved reference article independently.

Identify the concrete elements that contribute to its quality:
- Discovery value.
- Topic relevance.
- Reader-oriented title.
- Engaging introduction.
- Author perspective.
- Explanation of the technology.
- Explanation of capabilities.
- Practical applicability.
- Recognizable developer tasks.
- Concrete examples.
- Technical concepts and component relationships.
- Supported editorial opinions.
- Factual correctness.
- Relevant source references.
- Appropriate technical depth.
- Material limitations.
- Reading experience.
- Motivation to explore further.
Use Experiment 35 and Experiment 36 participant feedback as the primary editorial evidence.

Do not invent new quality criteria or present interviewer preferences as validated participant preferences.

Identify which characteristics are common across the references and which are topic-specific.

Do not convert successful writing techniques into mandatory universal article templates.
7. Phase 2 — Compare the article variants
For each topic, compare:
- Condition A: direct generation without the detailed editorial profile.
- Condition B: direct generation with the editorial profile.
- Condition C: production pipeline generation.
- The approved reference article.
Investigate:
- Missing substance.
- Unnecessary technical detail.
- Excessive compression.
- Discovery value.
- Practical relevance.
- Explanatory clarity.
- Reader engagement.
- Personal voice.
- Source visibility.
- Unnecessary qualifications.
- Appropriate factual boundaries.
Use concrete text fragments to support findings.

Distinguish between:
- Quality limitations already present in the original generation.
- Improvements introduced during participant-guided refinement.
- Differences attributable to presentation or translation.
- Differences whose cause cannot be established.
Account for the known methodological limitations of Experiment 36.

Do not treat direct generation and production pipeline generation as a fully controlled causal comparison.
8. Phase 3 — Information traceability analysis
Trace editorially valuable information from the frozen source bundle through each production pipeline stage:

Source → Idea → Research → Synthesis → Narrative → Compose

For every topic, identify the information elements required to support the approved reference article.

Classify the provenance of each element as:
- Present in the original frozen source.
- Supported editorial interpretation.
- Added during reference refinement.
- Introduced through later verified source supplementation.
- Not demonstrably supported by the available sources.
Do not classify information as lost by the production pipeline if it was unavailable in the original pipeline input.

Create a traceability matrix for each topic.

Example:
Information element	Source	Idea	Research	Synthesis	Narrative	Compose	First material loss
Core capability	Present	Present	Present	Present	Present	Present	None
Everyday developer task	Present	Partial	Present	Omitted	Absent	Absent	Synthesis
Practical example	Present	Not observable	Omitted	Absent	Absent	Absent	Research


Use appropriate classifications:
- Preserved.
- Partially preserved.
- De-emphasized.
- Omitted.
- Distorted.
- Strengthened without sufficient evidence.
- Added without sufficient evidence.
- Not applicable.
- Not observable.
For each significant information loss:
- Identify the earliest observable stage.
- Quote or reference the supporting evidence.
- Describe its editorial consequence.
- Identify relevant agent instructions or information-contract limitations.
- State the confidence level of the diagnosis.
- Document alternative explanations.
The earliest observable loss is not automatically proof of its underlying cause.
9. Phase 4 — Agent responsibility analysis
Evaluate each agent independently and within the workflow.
Idea
Investigate whether Idea:
- Identifies worthwhile technological discoveries.
- Recognizes practical or future professional relevance.
- Selects an appropriate editorial scope.
- Preserves opportunities for recognizable examples.
- Narrows the subject prematurely.
- Confuses technical distinctions with the central editorial insight.
Research
Investigate whether Research:
- Collects information needed to explain the technology.
- Preserves practical applications and examples.
- Retains relevant sources and attribution.
- Supplies sufficient explanatory context.
- Identifies material limitations.
- Introduces unnecessary emphasis on unknowns or defensive qualifications.
- Supports the selected Idea without unnecessarily restricting useful adjacent information.
Synthesis
Investigate whether Synthesis:
- Identifies a meaningful central insight.
- Selects the right supporting evidence.
- Preserves discovery value.
- Preserves sufficient explanatory substance.
- Retains practical examples and applications.
- Removes low-value information appropriately.
- Excessively compresses the research.
- Prevents downstream agents from developing a rich but focused story.
Narrative
Investigate whether Narrative:
- Develops an engaging and meaningful story.
- Preserves the intended editorial scope.
- Connects technology, capability and practical relevance.
- Develops the information rather than merely restating the central insight.
- Retains sufficient material for the final writer.
- Produces an overly narrow or mechanical progression.
Compose
Investigate whether Compose:
- Receives sufficient material to produce a standalone article.
- Can apply a personal, natural editorial voice.
- Provides appropriate explanatory depth.
- Incorporates practical examples and source links.
- Applies format-specific requirements correctly.
- Communicates supported capabilities directly.
- Avoids unnecessary defensive writing.
- Removes repetition without removing essential substance.
- Is restricted by upstream outputs or by its own instructions.
For every agent, document:
- Current responsibility.
- Observed contribution.
- Observed limitations.
- Supporting evidence.
- Potential improvement opportunities.
- Dependencies on upstream and downstream agents.
Do not assume that every agent requires modification.
10. Phase 5 — Workflow architecture and information contracts
Evaluate the architecture as a whole.

Investigate:
- Whether responsibilities are sufficiently distinct.
- Whether responsibilities overlap unnecessarily.
- Whether the pipeline progressively enriches or merely compresses information.
- Whether downstream agents receive the evidence and context needed for their responsibilities.
- Whether the current output structures restrict editorial development.
- Whether the workflow preserves source provenance.
- Whether early editorial decisions become unnecessarily irreversible.
- Whether the editorial intent remains visible throughout the workflow.
- Where the validated editorial profile could be introduced most effectively.
- Whether additional information paths between agents should be investigated.
Preserve the established architectural principle that Idea, Research, Synthesis and Narrative remain format-agnostic wherever appropriate, while Compose handles format-specific presentation.

However, investigate whether the distinction between editorial intent and output format is currently implemented correctly.

Consider alternatives, including:
- Preserving the existing architecture with targeted prompt improvements.
- Revising information contracts.
- Changing how editorial intent is propagated.
- Allowing selected downstream agents access to additional upstream information.
- Adjusting agent responsibilities.
- Consolidating or removing responsibilities that provide insufficient value.
These alternatives are diagnostic considerations, not implementation instructions.

Do not favor architectural change merely because direct generation performed better in Experiment 36.
11. Phase 6 — Root cause analysis
Consolidate the findings into a limited set of meaningful root causes or evidence-supported hypotheses.

Avoid presenting every individual symptom as a separate root cause.

For each identified cause, provide:
Field	Description
Cause ID	Unique reference
Description	Concise explanation
Affected agents	Relevant workflow stages
Evidence	Exact artifact references and observations
Editorial impact	Consequence for the final article
Occurrence	Topics in which the problem was observed
Confidence	High, medium or low, with justification
Alternative explanations	Other plausible causes
Validation status	Established, strongly supported or hypothetical
Potential intervention	A narrowly described improvement opportunity


Clearly distinguish observational findings from causal claims.

A hypothesis requiring a new model run must remain a hypothesis.
12. Phase 7 — Prioritized improvement strategy
Based on the root cause analysis, develop a pragmatic improvement strategy.

Prioritize proposed interventions according to:
- Expected editorial benefit.
- Strength of supporting evidence.
- Breadth of applicability.
- Implementation effort.
- Architectural impact.
- Regression risk.
- Ability to test independently.
- Alignment with the desired editorial outcome.
Avoid arbitrary numerical scoring unless it adds demonstrable value.

Prefer a small number of high-value improvements over a long list of minor prompt adjustments.

Identify quick wins where supported by evidence.

Recommend one primary intervention for Experiment 38.

For that intervention, describe:
- The problem being addressed.
- The supporting evidence.
- The hypothesis.
- The proposed change.
- The agents or components affected.
- Why this intervention should be tested first.
- The expected improvement.
- Potential regressions.
- A practical validation approach.
- Criteria for deciding whether the intervention succeeded.
Preserve factual correctness as a mandatory quality gate.

Use the approved articles as editorial references, not as exact text reproduction targets.

Do not execute the proposed intervention.
13. Experiment artifacts
Create the following directory structure:
PromptExperiments/Editorial/
  experiment-37-editorial-quality-gap-analysis/
    experiment-37-prompt.md
    experiment-37.log
    experiment-37.md
    reference-characteristics.md
    article-comparison.md
    agent-analysis.md
    architecture-analysis.md
    root-cause-analysis.md
    improvement-roadmap.md
    experiment-38-proposal.md
    topics/
      topic-01/
        traceability.md
        findings.md
      topic-02/
        traceability.md
        findings.md
      topic-03/
        traceability.md
        findings.md

Maintain sufficient evidence references to make every significant finding independently reviewable.

Avoid unnecessarily duplicating artifacts already preserved in Experiments 35 and 36.

Persist progress incrementally.

The experiment log should record:
- Workspace verification.
- Repository revision.
- Artifacts inspected.
- Analysis activities.
- Important discoveries.
- Emerging and rejected hypotheses.
- Decisions.
- Environmental limitations.
- Artifact verification.
- Git delivery status.
Structure the log for practical readability. Avoid repetitive methodological boilerplate after every observation.
14. Experiment boundaries
This is a read-only diagnostic investigation of production behavior, with documentation as its only permitted repository change.

Do not:
- Execute new article generations.
- Execute new model evaluation runs.
- Modify existing production prompts.
- Modify application source code.
- Change application configuration.
- Change the workflow architecture.
- Introduce new infrastructure.
- Implement an editorial judge.
- Modify previous experiment artifacts.
- Start Experiment 38.
- Claim unsupported causal findings.
Use available tooling to inspect and analyze existing evidence.

Do not reconstruct missing execution evidence and present it as an actual captured result.
15. Autonomy and progress
Execute the experiment autonomously.

No interactive editorial interview is required.

Provide concise progress updates at the following milestones:
1. Repository and artifact verification completed.
2. Reference characteristics and article comparisons completed.
3. Information traceability completed.
4. Agent and architecture analysis completed.
5. Root cause analysis completed.
6. Improvement strategy and Experiment 38 proposal completed.
7. Artifacts verified and delivered.
Only request participant input if a material ambiguity or environmental limitation prevents reliable continuation.
16. Completion criteria
Experiment 37 is complete when:
- All three topics have been analyzed.
- Approved references and original variants have been compared.
- Information traceability matrices have been completed.
- All five agents have been evaluated.
- Workflow architecture and information contracts have been reviewed.
- Significant quality gaps have evidence references.
- Established findings are separated from hypotheses.
- Improvements have been prioritized.
- One primary intervention for Experiment 38 has been proposed.
- All analysis artifacts have been saved and verified.
- Production prompts, code and configuration remain unchanged.
Document incomplete evidence or unresolved questions explicitly.

Do not require every research question to have a definitive causal answer.
17. Git delivery
After completing the analysis:
- Verify all Experiment 37 artifacts.
- Verify that production files and previous experiments remain unchanged.
- Verify that the artifacts contain no credentials or other sensitive material unsuitable for the public repository.
- Commit only Experiment 37 artifacts.
- Push to main.
- Verify the remote commit.
- Preserve unrelated changes and Git history.
Commit message:

docs: complete experiment 37 editorial quality gap analysis
18. Final reporting
Provide a concise final report in Dutch, while maintaining detailed experiment documentation in English.

Include:
1. Executive conclusion.
2. Most significant quality gaps.
3. Identified or suspected root causes.
4. Supporting examples from the three topics.
5. Assessment of individual agents.
6. Assessment of the architecture.
7. Prioritized improvement opportunities.
8. Recommended intervention for Experiment 38.
9. Remaining uncertainties.
10. Commit hash and artifact locations.
Focus on actionable conclusions rather than repeating the entire experiment documentation.
19. Guiding principle
Nuëyon.Compose should not merely produce factually correct content.

It should produce factually reliable, engaging and professionally relevant technology discoveries that make developers enthusiastic about exploring something new.

The purpose of the current investigation is to discover what prevents the existing pipeline from achieving that outcome.

Begin Experiment 37.
