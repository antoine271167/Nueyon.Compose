# Experiment 38 - Research for Editorial Substance

Status: COMPLETE. Final decision: PARTIAL SUCCESS. No production promotion. Started 18 December 2026; resumed 22 December after environment disconnect. Participant review in Dutch; detailed documentation in English. Git delivery receipt is a post-publication companion.

## Executive conclusion
The Research-only intervention repeatedly retains useful source-grounded task evidence, but that information is excluded by Synthesis and does not improve the final articles enough. Research gains are real but incomplete; end-to-end editorial quality remains below Antoine's target. Keep the candidate experimental and test downstream selection separately.

## Prompt intervention
Only Research.system.prompt.md differs: build evidence sufficient to substantiate AND explain the selected Idea; retain relevant context, relationships and supported practical examples in transferable Facts; preserve source URLs and distinguish illustrations from demonstrated outcomes. No format checklist, invented example or relaxed factual rule. All user/validation/downstream prompts, contracts, selected Ideas and frozen evidence remain unchanged.

## Execution and integrity
Production baseline: 729514331eae7b68525e4a91b18cdd31f5fc8143. Publication parent: ba274b0f89a4c2bc4e74dfcc89800896f245bc2f. Remote changes since baseline add only E36/E37 artifacts; all 39 historical prompt snapshots match baseline.

Six baseline and six candidate independent Research -> Synthesis -> Narrative -> Compose executions; unchanged production CLI/agents/schemas and parsing, configured OpenAI gpt-6-luna, Research semantic judge disabled by production default. Article format throughout. No Idea rerun, editorial-profile input or reference enrichment. All three original source hashes verified.

Nine pipelines completed 18 December. Next Research failed with HTTP 0/no result during environment disconnect; diagnostics preserved under interruptions/. Remaining three completed 22 December. T02 repetition 2 is split across dates and not a clean contemporaneous pair. Primary review pairs and T01 replication are from 18 December; T03 replication is paired on 22 December. Provider revision drift cannot be excluded.

Inputs, deterministically rendered user prompts, parsed JSON contracts, Markdown outputs, timings, exit codes and errors retained. Raw provider envelopes, per-call returned model, token usage, finish reasons and SDK retries are unavailable through the CLI; not invented. Availability smoke tests are distinct from per-call telemetry. Twelve runs/48 outputs pass structural, JSON, heading, format, hash and credential-pattern checks; production file hashes unchanged.

## Findings
| Level | Baseline versus candidate |
|---|---|
| Research | Concrete diagnostic ticket/JSON examples in 0/6 baseline versus 4/6 candidate outputs. Aspire topology missing in both conditions. Original URLs in 0/6 baseline versus 6/6 candidate Research outputs. Qualified local gain, not complete coverage. |
| Traceability | Synthesis explicitly removes newly retained ticket/JSON tasks in both repetitions; strips fuller Aspire context and candidate URLs. Zero candidate finals contain diagnostic examples; no final in either condition has source links. |
| Factual quality | No material candidate regression identified against frozen evidence. Minor release-name/anchor imprecision and autonomy-boundary caution documented separately. No fabricated author tests, outcomes or metrics identified. |
| Editorial quality | Final pieces remain sparse definitions/capability notes. T01 status/probability differences do not restore practical explanation. Actual participant review rejects quality of both conditions. |

## Participant results
| Topic | Preference after neutral presentation | Meaning |
|---|---|---|
| IDecisionClient | Neither | Dull/impersonal, unnatural translated vocabulary, too little useful substance |
| Aspire/Mermaid | Baseline (Article 01) least bad | More like an article; both poor quality |
| C# file-based apps | Candidate (Article 01) least bad | Both far too short; 'lighter' work insufficiently explained |

Candidate relative preference on 1/3 topics; no quality/publication approval for any article. GO requirement (>=2/3 plus meaningful final improvement) not met. PARTIAL SUCCESS fits repeated useful local gains with directly observed downstream loss and no material factual regression. T02's missing topology qualifies local success; do not present Research as solved.

Verbatim replies are in participant-feedback.md. T01/T02 Dutch presentations were faithful translations and can affect voice/vocabulary judgment; T03 was original Dutch. No article rewritten during evaluation; no automated editorial judge or inferred participant answer.

## Recommendation
Do not promote. Preserve candidate for a separately authorized controlled Synthesis experiment: retain minimum explanatory substance/task/provenance with Research and other stages fixed. Impersonal style and vague terminology remain additional downstream limitations; investigate without simultaneously rewriting every agent. No Experiment 39, architecture change or downstream optimization started.

## Delivery
Authoritative artifacts: C:\Workspaces\Nueyon.Compose\PromptExperiments\Editorial\experiment-38-research-for-editorial-substance. Includes instructions/log, frozen prompts/diff, test plan/source verification, 12 run directories, error diagnostics, three topic matrices/findings, four evaluation reports, actual participant feedback, presentations/provenance, recommendation and integrity manifest. Only E38 artifacts are in scope for the instructed Git commit. Existing unrelated E36/E37 local files and history preserved. Exact final commit/remote verification appear in git-delivery.json and the final chat response; receipt is excluded from its own commit.
