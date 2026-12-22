# Experiment 40 - Writer Validation

## Decision

**GO for consideration of production integration.** The experimental Writer was preferred in all three primary comparisons. Antoine judged the Aspire article excellent and the C# article good enough, with reservations. The IDecisionClient article was preferred but fell short of publication readiness. No production changes are authorized by this decision.

## Evidence

| Topic | Primary participant judgment | Additional repetition |
|---|---|---|
| IDecisionClient | Candidate preferred, neither publishable. Approximately 80% of the first draft would be retained. Boring, insufficiently personal, and 'gekalibreerde zekerheid' felt unnatural. | Candidate develops a ticket example and typed flow. Both candidates repeat boundaries. Baselines read as short API descriptions. |
| Aspire and Mermaid | Candidate excellent; baseline poor. | Candidate shows the command and embedding again. Baseline remains a brief description. Candidate repeats the workflow and qualifies graph scope. |
| C# file-based apps | Candidate good enough, less good than the first comparison. 'Niet ... maar' phrasing felt AI-generated and the final paragraph less personal. | Candidate adds the SDK version and practical context but repeats the mechanism and unnecessary performance qualification. Baselines remain concise definitions. |

The primary mapping is recorded in presentation-mapping.json. All three first articles happened to be the candidate. The order was randomized before generation, but this coincidence and the conspicuous language differences weaken blinding. No actual publication was authorized.

## Factual integrity

Manual review found no material factual regression or invented personal test. Candidate examples are hypothetical. Some specific labels go beyond the supplied Narrative, although the source supports ticket categorization. This is a minor input-boundary concern, recorded in factual-evaluation.md. Baselines omitted some constraints and practical context. Source bundles were used only for evaluation.

## Editorial and consistency findings

The candidate more often makes practical relevance visible early and develops the relationship between capabilities and developer tasks. The second repetition supports this pattern in the analyst review, but has no participant rating. Repetition and defensive qualifications remain weaknesses. The participant specifically identified repetitive contrastive phrasing and an impersonal ending.

Language is a significant confound. Four baseline articles on topics 01 and 02 were English; all candidate articles and both topic 03 baselines were Dutch. The Writer explicitly requests Dutch. The observed preference supports the complete Writer instruction set, including language guidance, and cannot isolate the effect of editorial freedom alone. Direct API calls with a shared JSON container approximate, but do not exercise, the production MAF runtime.

## Execution

Six frozen Experiment 38 candidate Narratives, two per topic. Twelve independent GPT-6 Luna requests, six per condition, no upstream executions or retries. All returned the requested model and completed with stop. Exact requests, raw responses, original articles and metadata are retained. The model was not substituted. The available SDK was 11.0.101 and the project targets .NET 10. No production build was required for unchanged code, and MAF execution was not tested.

## Next steps

See integration-recommendation.md and next-experiment-proposal.md. No production prompt was changed and no next experiment was started.
