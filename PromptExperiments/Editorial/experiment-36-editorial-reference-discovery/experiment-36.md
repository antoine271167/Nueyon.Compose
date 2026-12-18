# Experiment 36 — Editorial Reference Discovery

Status: REFERENCES AND FINAL FINDINGS APPROVED. Research complete with documented capture limitations. Git delivery authorized after verification.
Dates: 2026-12-16 to 2026-12-18, Europe/Amsterdam.
Participant/editorial evaluator: Antoine. Interview: Dutch. Technical documentation: English.
Repository: antoine271167/Nueyon.Compose, main. Artifacts: this directory.

## 1. Outcome and approvals

Three topics, three frozen source bundles, nine original articles and three explicitly approved references are retained. For all topics Antoine selected direct generation with the Experiment 35 profile (B) as the initial refinement basis. Each selected draft required editing before approval.

| Topic | Testcase | Preferred initial article | Reference approval | Approved file |
|---|---|---|---|---|
| IDecisionClient | New technology | Artikel-03, B | Q13: ja; revision 02 | topics/topic-01/reference-article.md |
| Aspire/Mermaid | Practical quick win | Artikel-01, B | Q24: ja; revision 03 | topics/topic-02/reference-article.md |
| C# file-based apps | Capability within established technology | Artikel-01, B | Q33: ja, goed artikel; revision 01 | topics/topic-03/reference-article.md |

References are exact SHA256-verified copies of approved revisions, with reference-approval.json receipts. Q34 explicitly approves the final findings: ja, akkoord. final-approval.json preserves that approval. Actual external publication of the articles was not requested.

These results establish a personal editorial target with interview evidence. They are not independent audience validation or a causal estimate. Full production alternative/retry/provider telemetry was unavailable; capture scope remains limited. Do not describe this as a fully instrumented benchmark.

## 2. Objective, preparation and topic selection

Develop participant-approved complete articles before optimizing individual agents. Build on Experiment 35, preserve factual correctness, compare direct generation without/with the validated profile against the current pipeline, and refine through a Dutch adaptive interview. Full protocol: experiment-36-prompt.md.

All Experiment 35 artifacts were read and hashed. The original treatment remains editorial-profile.md; later findings are separate in editorial-findings.md and were not silently added to later initial B prompts.

Repository origin/main and a clean initial working tree were verified. Filesystem create/read/update/delete probe passed. SDK 10.0.404 available. Initial default builds failed without diagnostics; single-node/no-shared-compiler invocations passed with zero warnings/errors. An administrative workflow smoke run passed. Baseline hashes cover tracked production files.

Initial shortlist: IDecisionClient, NuGet staged publishing and Aspire/Mermaid. Antoine selected IDecisionClient, then original candidate 3 as the second executed topic. NuGet was later considered somewhat boring for a developer (Q25). Alternative candidates were researched and C# file-based apps selected (Q26). This is his topic-interest preference, not general audience research. Directory numbers represent execution order.

## 3. Generation and evaluation method

Primary evidence was condensed into one common Dutch source-bundle.md per topic before generation; freeze.json records its hash. Sources/dates where established, snapshots, claims and interpretation boundaries are retained. Conditions used the same evidence bytes; production source loading and filtering differed from direct generation.

- A: independent direct gpt-6-luna call with audience/general objective and factual boundaries, without detailed Experiment 35 preferences.
- B: same model, configuration policy, base task and independent request, plus unchanged Experiment 35 profile. No previous article/interview history was passed to those model requests.
- C: existing workflow/prompts. Its hardcoded final format is LinkedInPost. That output was retained; the same captured Narrative went through an additional unchanged production Compose call using supported Article format.

A/B sampling controls were omitted/default for both. Exact requests, raw responses, model IDs, token usage, original articles and metadata are retained. Production was configured with gpt-6-luna; raw per-call provider/model telemetry for C was not exposed and is not claimed captured.

Production templates were snapshotted, stage inputs captured, available intermediate outputs retained and user prompts reconstructed. Selected Idea and subsequent stages are retained. Full alternative Idea arrays, judge/retry internals and raw workflow provider responses/tokens were unavailable from the unchanged CLI. No production modification added instrumentation.

C articles for topics 01/02 were English; separately recorded faithful Dutch presentation translations were used. Topic 02 translation required one documented fidelity correction to the verb outputs; raw translation remains preserved. Topic 03 originals were all Dutch. These adaptations limit direct comparison and cannot be attributed to individual agents.

Order was randomized once per topic using Fisher-Yates with cryptographic random indices, then stored separately from neutral files. Conditions were disclosed after initial reading/selection, before refinement. Mappings are in each topic's condition-mapping.json/.md.

Antoine evaluated one article at a time through Q03–Q33, one adaptive question per exchange. Original Dutch answers are verbatim in experiment-36.log and topic feedback.md. Direct statements, observed choices, interpretations and hypotheses are distinguished. The assistant reviewed facts; Antoine judged editorial quality. Existing production validation was not an added editorial judge.

## 4. Factual integrity and environmental limits

Initial outputs were retained without silent repair. Bounded factual review identified no material contradictions in the claims retained for presentation. Omissions, length, low-value qualifications and source-link quality were recorded separately from truth. No independent accuracy certification is claimed.

Reference revisions were checked against frozen evidence; later documentation supplements provided verified contextual links without retroactively changing initial bundles. Removing disclaimers did not authorize new accuracy, speed, completeness or production-readiness claims.

The topic-03 plain JSON example failed locally because the sandbox could not write an ilcompiler package cache. A separate example with documented PublishAot=false passed on one synthetic fixture. Both outcomes/code/commands remain. This is not a general directive requirement, performance/portability proof or Antoine's personal test. Reference wording does not claim that its plain example passed here.

Automatic approval review rejected a UserSecrets-backed model lookup during topic-03 preparation as credential probing without explicit authorization. It was not retried. After preparation, Q27 explicitly authorized the existing Nuëyon.Compose configuration, including its UserSecrets API key, for actual article generations (Ja dat mag). Generations succeeded; the key is outside artifacts.

Bold introductions were initially omitted and added after reminders; all topic-03 presentations had this formatting before first reading. Topic 02 has separate terminology-corrected copies following the resourceoverzicht request. Original raw/earlier presentation files remain unchanged. These are minor presentation confounds, not hidden treatment changes.

The Windows environment became unavailable during final report writing after Q33. Three reference approvals had persisted, but the report rewrite had not. Q34 approved the chat summary. On restoration this report was recreated from the approved findings and original evidence; no generations were repeated. progress-history.md retains the earlier iterative report.

## 5. Initial comparison and reference development

Approximate whitespace-token counts include Markdown, links and code. They describe artifacts, not measured reading time or validated targets. C counts refer to original Article outputs; translations can change counts. Full hashes/mappings: article-inventory.json.

| Topic | A | B | C | Approved reference |
|---|---:|---:|---:|---:|
| IDecisionClient | 887 | 626 | 95 | 376 |
| Aspire/Mermaid | 602 | 417 | 81 | 385 |
| C# file-based apps | 866 | 504 | 71 | 370 |

B supplied the preferred starting point in all three evaluations. It did not automatically meet the target: revisions reduced caveats/detail, improved familiar vocabulary/source placement and adjusted presentation/author voice. One sample per condition does not estimate repeatability or causality.

A was informative and could be clear/natural, but repeatedly too long or burdened by low-value details/qualifications; topic 01 also felt like a blog summary. C's three Article outputs were insufficiently substantial: very short, like documentation or a side note, lacking examples/sources/context, or merely stating a feature exists. These are end-output observations, not proof about which stage caused them.

Approved references combine a standalone introduction, practical explanation/example, high-level component relationships, natural language and useful links. Both verbosity and extreme compression missed the target. No universal word-count optimum follows from reference lengths.

## 6. Participant-grounded findings

Validated here means directly stated, clarified, selected or approved by Antoine, not independently/statistically validated. Q34 approves the final synthesis summarized in chat.

| ID | Finding | Evidence and scope |
|---|---|---|
| F01 | Natural, human-feeling prose matters | Q10–Q11, Q15–Q16/Q20, Q28/Q31. Perceived voice, not AI-detection evidence. |
| F02 | Standalone discovery needs context, explanation and examples | Q07–Q09, Q18, Q30. A bare existence statement is insufficient. |
| F03 | Shorten by removing low-value content while retaining substance | Q03–Q05, Q07, Q10, Q17–Q18/Q20, Q28/Q31. Topic-02 first-article length was exactly right, while shorter C was inadequate. |
| F04 | Include caveats only when genuinely necessary for this reader/task | Concrete examples Q03–Q05, Q10, Q28/Q31. Removing caveats does not permit guarantees; threshold is contextual. |
| F05 | Put links at relevant source/technical mentions; avoid repeated source-reporting prose | Q03, Q07/Q12, Q31. Preserve attribution for an actor's opinion/promise/result. |
| F06 | The introduction should invite curiosity and be bold | Q04/Q11/Q16. Source-informed author perspective was requested as a possible improvement and appears in approved reference 01. |
| F07 | Explain components/interactions at a high level | Q08–Q09; Q29 confirms the C# example is sufficient. No blanket tutorial/code requirement. |
| F08 | Familiar professional vocabulary beats awkward/formal alternatives | resource overzicht Q19; proberen for verkennen Q22; startpunt Q23; tool Q28; C#-project in title Q31. No global translation rule. |
| F09 | Titles should invite reading with accessible wording | Q08/Q15/Q20/Q30–Q31; .csproj specifically rejected in the title. |
| F10 | Prefer direct usefulness statements and fewer defensive counterpoint clauses | Q10/Q23/Q31 and exact participant edits. Appropriate factual uncertainty remains. |
| F11 | Topic enthusiasm and publication-ready approval differ | Q06 further-reading/publication interest versus later explicit Q13 reference approval. |
| F12 | B originals were the preferred refinement basis on all three topics | Q10/Q21/Q32 and mappings. Repeated local preference; general/causal effect unproven. |

## 7. Context, writing techniques and avoided approaches

Depth depends on adequate explanation. Component/request-response explanation clarified the middle ground; one short code example was enough for C#. Command alternatives, argument mechanics, sample framework inventories and irrelevant benchmark disclaimers were low-value here. Version prerequisites that determine whether the reader can try a feature can still be material.

Author presence can come from an honest source-informed judgment, without a hands-on claim. A personal introduction is one successful form, not a mandatory formula. Publication context was explicitly called a LinkedIn article during topic 02; this does not redefine the experiment as feed-post generation.

Effective techniques in approved revisions: one concrete everyday task; direct title/bold lead; sufficient component interaction; compact code/diagram when useful; contextual source links; invitation to try/read more; familiar developer vocabulary; and concise factual boundaries integrated into explanation. The references are concrete targets, not a scored rubric or rigid template.

Avoided approaches: vendor-blog recap framing, context-free definitions, exhaustive feature/CLI inventories, defensive accuracy/speed/completeness disclaimers where no corresponding promise is made, repeated source-reporting phrases, awkward translated compounds and habitual counterpoint endings. Scope: Antoine's discovery-article context.

## 8. Pipeline comparison and further questions

C failed the standalone-article target in all three readings while retaining narrow supported claims. The supported conclusion is an end-to-end gap in substance/context/examples/source visibility at the final Article output under this setup.

Further questions, without implementing interventions:
- Where do details needed for a standalone explanation/example disappear across retained stage outputs?
- Which differences arise from format configuration versus selection/narrative development?
- Do preferences hold with more topics, repeated generations or other intended readers?
- How can necessary factual boundaries remain readable without repetitive disclaimers?
- Which refinements transfer across topics versus depend on task, knowledge or format?

These are questions/hypotheses, not validated agent diagnoses or recommendations to edit specific prompts. No Experiment 37, architecture change or production optimization was started.

## 9. Remaining uncertainties

One participant, three purposively selected topics, one initial sample per condition; no independent readers or engagement measures. Stochastic variation and individual profile elements were not isolated. A/B controlled prompt differences still do not identify a causal mechanism. C has extra format calls, two translations and incomplete telemetry; presentation formatting evolved. No broad performance benchmark or universal factual certification. Reference approval is subjective approval of these three specific articles.

Humor, opening patterns, exact jargon/caveat thresholds, timing novelty and word count remain context-dependent or untested. No preference weights, automated acceptance threshold or universal formula is established.

## 10. Verification and delivery

artifact-verification.json covers required files, freeze hashes, original response/article preservation, mappings/presentation hashes, reference/revision approval hashes and unchanged tracked production files. artifact-manifest.json inventories deliverable bytes/hashes with documented self/audit exclusions. Original evidence is experiment-36.log; the earlier iterative report is progress-history.md. editorial-findings.md is the concise approved target; editorial-profile.md preserves the initial treatment.

| Requirement | State |
|---|---|
| Approved topics, frozen bundles, initial variants | 3/3, 3/3, 9/9 |
| Human evaluation/refinement and approved references | Complete for all three; 3/3 explicitly approved |
| Rationale/source/factual records | Retained for all topics |
| Preliminary pipeline comparison | This report; limitations explicit |
| Full raw workflow alternative/retry/provider capture | Incomplete; unavailable from unchanged CLI |
| Final findings | Approved Q34: ja, akkoord |
| Artifact verification | See artifact-verification.json |
| Git delivery | Explicitly authorized including public logs/interviews in Q35; final commit and remote verification reported in chat |

Only this experiment directory is authorized for delivery to main. Required message: docs: complete experiment 36 editorial reference discovery. Preserve unrelated changes, production prompts/code and Git history. Remote head must match the expected parent before update. No reference article is published to an external content channel.

## Current Git publication checkpoint — 2026-12-18T12:46:17.3658048+01:00
Repository confirmed public. Automatic review rejected publication of an internal console log containing a local workspace path and workflow text. No tree, commit or ref update performed. Final findings and references remain approved; local deliverables prepared. Explicit public-artifact consent pending Q35, recorded in experiment-36.log and git-delivery-status.json. Do not upload indirectly or retry until that concern is resolved. Reload current bytes after consent; earlier in-memory transfer snapshot is stale.


## Public-artifact consent resolved — 2026-12-18T12:47:17.9014119+01:00
Q35 explicit 'ja' authorizes the full experiment directory, including interviews, execution logs, local filesystem paths and workflow content, in the public GitHub repository. This resolves the recorded missing-consent objection. Reverification and fresh snapshot precede delivery; no credentials or unrelated content are included. Original blocked attempts remain documented above for provenance. Final commit and remote verification are reported in chat.
