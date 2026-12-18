# Experiment 36 — Editorial Reference Discovery

Status: IN PROGRESS — topic 03 (C# file-based apps) initial blind evaluation. Two reference articles explicitly approved: topic 01 IDecisionClient and topic 02 Aspire/Mermaid.

## Objective and protocol

Develop three participant-approved reference articles and compare direct generation without/with the Experiment 35 editorial profile against the current production pipeline. The complete user instructions are preserved in `experiment-36-prompt.md`.

Authoritative location: `C:\Workspaces\Nueyon.Compose\PromptExperiments\Editorial\experiment-36-editorial-reference-discovery`.

## Preparation

- Repository: antoine271167/Nueyon.Compose, branch main. Initial Git working tree clean.
- Filesystem probe passed create, read, append, verification and delete in the experiment directory. The uniquely named temporary probe was removed.
- All three Experiment 35 artifacts reviewed. Its final report is complete with participant approval in E26. `editorial-profile.md` derives the experimental profile with evidence references and scope qualifications.
- Production prompt tree and workflow reviewed for responsibilities, evidence handling, narrative structure, final composition and execution boundaries. Idea selects ranked angles; Research verifies against supplied source; Synthesis receives Facts/Unknowns; Narrative structures the supported story; Compose renders the selected format. Research is source-bound, so external evidence must be collected and frozen before generation.
- .NET SDK 10.0.404 available. Initial default parallel builds returned exit 1 without compiler diagnostics. The single-node build subsequently passed with zero warnings/errors; no source or prompt edits were needed. Separate logs preserve the attempts.
- Model gpt-6-luna authenticated lookup and a minimal generation smoke check passed. Credentials stayed outside artifacts. See `model-availability.json` and the non-secret smoke request/response.
- Administrative production workflow smoke execution passed (exit 0), using production prompts from disk. All five stage-boundary inputs and displayed intermediate/final outputs are preserved under `preflight/`. This is not an article variant or evidence of editorial quality. See `preflight/workflow-status.json`.

## Important execution difference to resolve before Condition C

`StoryWorkflow.CreateComposeExecutor` currently constructs `ContentFormat.LinkedInPost`. The experiment requests articles. The CLI exposes individual agents, including Compose with an explicit composition specification. A possible no-code route is to preserve the production workflow run and inputs, then replay its Narrative through the unchanged production Compose agent using Article. This would be a documented additional composition call, not the unmodified workflow's original final output. Confirm exact input/result capture and report this difference before generating C. Do not quietly call the LinkedIn output an article or modify production to change its format.

## Topic selection

Antoine selected candidate 1, IDecisionClient (verbatim: `1`), then explicitly selected Dutch for the three articles. The other proposed topics remain unapproved. See topics/topic-01/topic-selection.md and experiment-36.log.

## Integrity and pending work

Topic 01's common Dutch evidence digest is frozen with SHA256 249740365E7068ABCC681A2AA67B851F2ED5EED1C7842F6BCBF3AC560AB6284A. A/B were generated in independent gpt-6-luna API calls with identical configuration and base task; B alone received the profile. Both original requests, outputs, responses, model IDs and usage are retained. The complete production workflow and additional unchanged Compose Article call succeeded; stage inputs, selected Idea, intermediate outputs and original final outputs are retained. See topics/topic-01/.

Production C generated English despite Dutch source material. Its original Article is retained without edits. A separate gpt-6-luna translation, with an explicit no-expansion/no-editorial-improvement instruction, supplies Dutch presentation. Sentence-level fidelity was checked. This additional transformation and the Article composition call limit causal comparison. The participant was told generically that one original required translation; no condition or identifier was revealed. Workflow raw provider responses, alternative ideas/retry details and per-call token telemetry are unavailable from the existing CLI and are explicitly incomplete; do not invent them.

Factual review identified no material contradiction in the initial outputs. Coverage and reading quality are for the participant to evaluate. No initial article was repaired or regenerated on editorial grounds. Order randomized once with Fisher-Yates/cryptographic indices and saved separately from neutral presentation files. Three Dutch presentation files exist; no human article feedback or reference revision yet.

Pending: show the first neutral article, collect initial impressions, then adapt the Dutch interview one question at a time. Withhold condition mapping until initial evaluation of all three articles is complete. Discuss translation/format/telemetry limitations when interpreting differences. Do not attribute differences to individual agents. All approval and final-finding criteria still apply.

## Completion tracker

| Requirement | Current state |
|---|---|
| Approved topics | 3/3 — IDecisionClient, Aspire/Mermaid, C# file-based apps |
| Frozen source bundles | 3/3 |
| Initial article variants | 9/9; topics 01/02 C translated for presentation; topic 03 all originals Dutch |
| Human editorial evaluation | First article feedback recorded; Q04 pending |
| Explicitly approved references | 2/3 — topic 01 revision 02 and topic 02 revision 03 |
| Editorial rationale | Pending |
| Preliminary pipeline comparison | Pending |
| Final findings and participant approval | Pending |
| Git delivery | Deferred until final approval |

## Resume instructions

Read the complete prompt, this report, chronological log, editorial profile and topics/topic-01/feedback.md. The current question is Q03: "Wat is je eerste indruk van dit artikel?", concerning presentation/Artikel-01.md. Wait for the reply; do not repeat generation or reshuffle. Record the participant's answer verbatim in Dutch. Keep conditions concealed until all initial evaluations are complete. Do one topic at a time. Append every completed interview exchange with a recording timestamp in Europe/Amsterdam and maintain the report. Never declare reference or final findings approved on Antoine's behalf. Preserve unrelated changes. Commit and push only Experiment 36 artifacts after final approval, using the specified commit message.


## Latest interview checkpoint — 2026-12-16T21:29:17.6995078+01:00
Artikel-01: participant says it feels like a blog summary, is too long, repeatedly attributes functionality to Microsoft, and uses excessive caveats (specific examples recorded verbatim in feedback.md and log). No general ban on sources or material limitations inferred. No initial variant edited. Current pending question Q04: Was er iets in dit artikel dat je nieuwsgierig maakte naar IDecisionClient? This checkpoint supersedes the earlier Q03 resume question. No conditions revealed or references approved.


## Latest interview checkpoint — 2026-12-16T21:33:00.2427925+01:00
Q04 completed: the introduction under the title is inviting and immediately raises curiosity about how the technology works, but its final qualification ('maar neemt niet weg dat ...') detracts from it. This is participant testimony about the specific passage, not a general ban on caveats. Current pending Q05: In hoeverre beantwoordde de rest van het artikel je vraag hoe het precies werkt? This checkpoint supersedes earlier pending questions. Conditions remain concealed; no article edits or approvals.


## Latest interview checkpoint — 2026-12-16T21:37:42.3310372+01:00
Q05 completed: participant finds the explanation sufficient, but considers the generic warning about suitability for every AI task obvious and sample .NET-version information uninteresting here. Do not generalize this to all compatibility information or all capability boundaries. Current pending Q06: Wat zou je na het lezen van dit artikel met IDecisionClient willen doen, als iets? This supersedes earlier pending questions. No variants edited, conditions revealed or references approved.


## Latest interview checkpoint — 2026-12-16T21:39:19.9717433+01:00
Q06 completed: participant wants to read more and publish an article about the interesting topic. This is topic publication interest, not approval of Artikel-01. First article feedback complete for now; proceed to unchanged presentation/Artikel-02.md, second in fixed random order. Current pending Q07: Wat is je eerste indruk van dit tweede artikel? Supersedes earlier pending questions. No reference approval, revision or condition disclosure.


## Latest interview checkpoint — 2026-12-16T21:43:13.5667485+01:00
Q07 completed: Artikel-02 is much too short, lacks links/source attribution, is insufficiently informative and contextualized, and feels like a documentation chapter rather than a standalone article. The exact missing context remains unresolved. Do not equate previous criticism of repeated attribution with removing sources. Current pending Q08: Welke context mis je het meest om dit als een zelfstandig artikel te kunnen lezen? Supersedes earlier pending questions. No reference approval, revision or condition disclosure.


## Latest interview checkpoint — 2026-12-16T21:46:15.8082448+01:00
Q08 completed: Artikel-02 needs an inviting introduction, compelling title, examples and a little more technical depth. The precise added depth is unresolved; no code or tutorial requirement inferred. Current pending Q09: Wat zou je technisch verder uitgelegd willen zien in dit tweede artikel? Supersedes earlier pending questions. No reference approval, revision or condition disclosure.


## Latest interview checkpoint — 2026-12-16T21:48:35.7768051+01:00
Q09 completed: desired technical depth is a high-level explanation of involved components and their interactions. No code, implementation tutorial or exhaustive architecture requested. Artikel-02 initial feedback complete for now; proceed to unchanged presentation/Artikel-03.md, third in fixed random order. Current pending Q10: Wat is je eerste indruk van dit derde artikel? Supersedes earlier pending questions. No reference approval, revision or condition disclosure.


## Latest interview checkpoint — 2026-12-16T21:58:32.3116434+01:00
Q10 completed: Artikel-03 is explicitly preferred so far for its human-feeling pleasant style. Participant requests slightly shorter text, less experimental-status emphasis, removal of specific unnecessary accuracy/calibration caveats, and fewer clauses naming a counterpoint (example: 'niet als bewezen waarheid.'). This is an initial comparative preference, not reference approval. Current pending Q11: Welke passage of formulering maakt dit artikel voor jou menselijk en prettig om te lezen? All initial impressions recorded; blind evaluation continues for concrete follow-up. No conditions revealed or variants edited. Supersedes earlier pending questions.


## Latest interview checkpoint — 2026-12-16T22:01:48.7902905+01:00
Q11 completed: title and introduction of Artikel-03 are good; participant prefers bold introduction and tentatively suggests source-informed first-person discovery wording. Initial blind evaluation complete, preferred article identified, mapping disclosed in the response after this checkpoint. Article 01=A, 02=C (Article-format adaptation plus Dutch translation), 03=B. Single-topic evidence is indicative, not causal proof. Pending Q12 asks whether to refine Artikel-03 as the first reference candidate with the concrete changes described in feedback.md. No revision or reference approval yet. Supersedes earlier pending questions.


## Latest revision checkpoint — 2026-12-16T22:02:46.2668735+01:00
Revision 01 prepared under the existing protocol authorization; no additional permission question was presented. Saved revisions/revision-01.md and factual/editorial rationale in topics/topic-01/editorial-rationale.md. Initial outputs preserved. Mapping revealed after completed blind evaluation. Pending Q12 is now: Hoe leest deze herziene versie voor jou? This supersedes the earlier draft permission checkpoint. No reference approved.

## Latest revision checkpoint — 2026-12-16T22:08:06.9168796+01:00
Q12 completed: participant calls revision 01 very good and requests contextual blog/type documentation links. Revision 02 saved with verified links and unchanged prose; previous revision and frozen bundle preserved. Pending Q13: Keur je deze versie goed als publicatieklare referentie voor onderwerp 1? This supersedes earlier pending questions. No reference approval inferred yet.


## Latest approval and resume checkpoint — 2026-12-16T22:09:19.8106722+01:00
Q13: participant explicitly approved revision 02 ('ja') as topic-01 publication-quality reference. Exact reference-article.md copy verified by SHA256; approval receipt saved. Topic-01 reference development complete. Other topics remain unapproved. Pending Q14 asks whether to select NuGet staged publishing for topic 02, as proposed in the original shortlist. Do not generate before selection. No external publication, final experiment approval or Git delivery inferred. This supersedes earlier pending questions.


## Topic 02 generation checkpoint
Antoine selected original candidate T3 (Aspire/Mermaid) as the next executed topic. Sequential slot is topics/topic-02; NuGet remains unapproved. Topic-01 reference remains approved. Four primary sources collected and Dutch digest frozen. Initial conditions use the same Experiment 35 profile and configuration policy as topic 01; topic-01 editorial refinements are not silently injected into initial B. Three initial generations in progress; do not present incomplete or unreviewed output. Current topic-02 work supersedes previous Q14 topic-selection checkpoint. No topic-02 article or final findings approved.


## Latest active checkpoint — 2026-12-16T22:15:13.2486611+01:00
Topic 02 Aspire/Mermaid is prepared: source bundle frozen, three original variants generated, production workflow and Article-format replay succeeded, factual review completed, one English original translated with separately retained raw/corrected translation. All available outputs and exact prompts saved. Known C telemetry and adaptation limitations remain. Random presentation order fixed; mapping concealed for this topic. Present topics/topic-02/presentation/Artikel-01.md. Pending Q15: Wat is je eerste indruk van dit artikel over Aspire en Mermaid? This supersedes prior checkpoints. Topic-01 approved reference remains unchanged; NuGet and final findings remain unapproved. No production edits or Git publication.


## Latest active interview checkpoint — 2026-12-18T10:59:53.3682832+01:00
Topic 02 Q15 completed: participant dislikes uncommon word 'resourcegraaf' in the title and prefers common language. Otherwise finds the article interesting and natural, not recognizably AI-written in his perception. No comparative preference, article approval or general authorship claim inferred. Pending Q16: Welke passage vind je een goed voorbeeld van die natuurlijke schrijfstijl? This supersedes previous pending questions. No variants edited or topic-02 conditions revealed.

## Latest presentation correction and interview checkpoint — 2026-12-18T11:01:52.0405227+01:00
Topic 02 Q16: participant says the whole article feels natural and reminds us of the agreed bold introduction. Acknowledge omission. Separate formatted presentation copies created for all three topic-02 articles with only introductory bold markup; originals and condition mapping preserved, hashes recorded. This presentation preference carries forward to subsequent topics without changing raw generation treatment. Use presentation/Artikel-01-opgemaakt.md for current reading and equivalent formatted files thereafter. Pending Q17: Hoe vind je de lengte van dit artikel? Supersedes earlier pending questions. No topic-02 reference approval or condition disclosure.

## Latest active interview checkpoint — 2026-12-18T11:02:49.2474697+01:00
Topic 02 Q17: participant finds Artikel-01 length exactly right. This is a local length judgment, not a universal word-count rule or reference approval. Artikel-01 initial feedback sufficient for now. Show presentation/Artikel-02-opgemaakt.md, second in fixed random order, with bold introduction and preserved prose. Pending Q18: Wat is je eerste indruk van dit tweede artikel over Aspire en Mermaid? Supersedes earlier pending questions. No topic-02 conditions revealed or reference approved.

## Latest active interview checkpoint — 2026-12-18T11:07:15.0859613+01:00
Topic 02 Q18 completed: Artikel-02 is much too short, feels like a side note and lacks information. Participant finds 'resourcegrafiek' awkward in translation; original wording references English translation, so intended direction is not silently resolved. Pending Q19: Hoe zou jij ‘resourcegrafiek’ hier zelf noemen? Supersedes earlier pending questions. No topic-02 condition disclosure, revisions or reference approval.

## Latest active interview checkpoint — 2026-12-18T11:11:00.2710552+01:00
Topic 02 Q19 completed: preferred term supplied verbatim as 'resource overzicht'; use standard compound 'resourceoverzicht' in later refinement while preserving original response. Artikel-02 initial feedback complete for now. Show presentation/Artikel-03-opgemaakt.md, third in fixed random order, with bold introduction and preserved prose. Pending Q20: Wat is je eerste indruk van dit derde artikel over Aspire en Mermaid? Supersedes earlier pending questions. No topic-02 conditions revealed, revisions made or reference approved.

## Latest active interview checkpoint — 2026-12-18T11:16:12.5827843+01:00
Topic 02 Q20 completed: Artikel-03 still uses the disliked term resourcegraaf; participant finds it slightly too long for a LinkedIn article, but clear, natural and well titled. Corrected terminology only in separate presentation/Artikel-NN-woordkeuze.md copies, preserving originals and recording hashes. All initial readings now recorded; mapping remains concealed pending comparative preference. Q21: Welk van de drie artikelen zou je als basis voor de definitieve versie kiezen? Supersedes earlier pending questions. No topic-02 reference approval. LinkedIn article is the participant's stated context, not silently a feed post.

## Latest active revision checkpoint — 2026-12-18T11:18:56.4390641+01:00
Topic 02 Q21 completed: participant selects Artikel-01 as basis. Blind evaluation complete; mapping revealed (01=B,02=C,03=A) after preference collected. Revision 01 saved with preferred terminology, bold introduction, contextual links, brief component flow and illustrative Mermaid example. Factual review and rationale saved; no original changed. Pending Q22: Keur je deze versie goed als publicatieklare referentie voor Aspire en Mermaid? Supersedes earlier pending questions. One approved reference so far; no final findings approval or Git delivery.

## Latest active revision checkpoint — 2026-12-18T11:25:58.6103091+01:00
Topic 02 Q22: almost approved, but closing sentence should use participant's exact wording 'Een handige optie die ik bij een volgend pull request graag zou proberen.' Verkennen feels formal and unlike his voice. Revision 02 saved with only that sentence changed; previous revision and factual review preserved. Pending Q23: Keur je deze aangepaste versie goed als referentieartikel? Supersedes earlier pending questions. No topic-02 reference approval inferred yet.

## Latest active revision checkpoint — 2026-12-18T11:30:49.8104356+01:00
Topic 02 Q23: participant requests startpunt for vertrekpunt and exact introductory sentence 'Dat is vooral handig wanneer je een wijziging aan meerdere onderdelen wilt uitleggen.' Revision 03 contains only those two substitutions, preserving bold formatting and previous factual boundaries. No reference approval inferred. Pending Q24: Is deze versie goed als referentieartikel? Supersedes earlier pending questions.


## Latest approval and resume checkpoint — 2026-12-18T11:32:25.5773921+01:00
Q24: explicit 'ja' approves topic-02 revision 03 as reference. Exact reference-article.md copy verified, approval receipt saved. Topic-01 reference remains approved. Two of three references complete. Pending Q25 asks whether to use remaining NuGet staged publishing candidate or another topic for the third testcase. No topic-03 generation before selection. No external publication, final findings approval or Git delivery inferred. This supersedes previous pending questions.

## Latest topic-selection checkpoint — 2026-12-18T11:37:58.1217213+01:00
Q25 response: NuGet staged publishing seems somewhat boring for a developer. Drop it from the active proposal and offer documented alternatives: EF Core named query filters, C# file-based apps, HybridCache request coordination. No third topic approved, frozen or generated. Pending Q26: Welk van deze onderwerpen spreekt je het meest aan? Supersedes earlier pending questions. Two references remain explicitly approved; experiment and final Git delivery remain pending.


## Latest active preparation checkpoint — client date 2026-12-18
Third topic selected: C# as script/file-based apps. Common source bundle frozen, primary snapshots and bounded example verification retained, exact non-secret A/B messages and generation plan prepared. No topic-03 articles generated. Automatic approval review rejected a UserSecrets-backed model-availability lookup as credential probing without explicit authorization. Do not retry/bypass. Pending Q27 asks explicit permission to use existing Nuëyon.Compose OpenAI configuration including UserSecrets API key for the actual three article generations. Await response before dependent requests. Source preparation complete; earlier two approved references unchanged. This supersedes previous pending questions.

## Generation authorization checkpoint — 2026-12-18T11:45:22.8107167+01:00
Q27 explicitly authorized the existing Nuëyon.Compose OpenAI configuration, including UserSecrets API key, for the three topic-03 article generations ('Ja dat mag'). The prepared generation script is running; no rejected availability lookup repeated. Keep key outside artifacts. Do not present partial/unreviewed outputs. After completion, capture production artifacts, check Dutch language and facts, prepare separate faithful translation if needed, randomize once and bold first paragraph in presentation copies.


## Latest active interview checkpoint — 2026-12-18T11:48:03.8360657+01:00
Q27 permission explicitly received; actual topic-03 generations completed without repeating denied availability lookup. Three original Dutch outputs retained; workflow and Article-format replay succeeded. Facts checked, nine total initial variants available. Topic-03 random order fixed, mapping concealed, intros bold consistently before first reading. Present topics/topic-03/presentation/Artikel-01-opgemaakt.md. Pending Q28: Wat is je eerste indruk van dit artikel over C# als script? This supersedes previous pending questions and blocker states. Two references approved; third reference, final findings approval and Git delivery remain pending.

## Latest active interview checkpoint — 2026-12-18T11:55:36.9996486+01:00
Topic 03 Q28: participant prefers tool to hulpmiddel, rejects the quoted build-cache/speed-guarantee sentence as an unnecessary caveat, and otherwise finds Artikel-01 very good. Preserve as concrete feedback; no unsupported performance claim or blanket ban on limitations inferred. Pending Q29: Geeft het codevoorbeeld je voldoende beeld van hoe je dit zelf zou gebruiken? Supersedes earlier pending questions. No topic-03 conditions revealed, initial variants edited or reference approved.

## Latest active interview checkpoint — 2026-12-18T12:00:11.1591367+01:00
Topic 03 Q29: participant confirms the example sufficiently explains how he could use the feature. No personal execution, reference approval or universal example rule inferred. Artikel-01 initial feedback sufficient for now. Show presentation/Artikel-02-opgemaakt.md, second in fixed random order. Pending Q30: Wat is je eerste indruk van dit tweede artikel over C# als script? Supersedes earlier pending questions. No topic-03 conditions revealed or original variants changed.

## Latest active interview checkpoint — 2026-12-18T12:03:53.2118951+01:00
Topic 03 Q30: Artikel-02 title is uninviting and .csproj is an undesirable technical term in that title. Article is much too short and lacks details, sources and examples; participant sees it as only announcing existence. Concrete feedback sufficient; move to presentation/Artikel-03-opgemaakt.md, third in fixed random order. Pending Q31: Wat is je eerste indruk van dit derde artikel over C# als script? Supersedes earlier pending questions. No topic-03 condition disclosure, original edits or reference approval.

## Latest active interview checkpoint — 2026-12-18T12:18:01.5335069+01:00
Topic 03 Q31: participant requests C#-project in title; remove alternate-command/argument detail, example-completeness caveats, package-recency disclaimer and absent-benchmark disclaimer; use caveats only when truly necessary and avoid repeating source-reporting phrases alongside links. Good pleasant writing, somewhat too long. All initial readings complete; no original edits or condition disclosure yet. Pending Q32: Welk van de drie artikelen zou je als basis voor de definitieve versie kiezen? Supersedes earlier pending questions. Third reference and final findings remain unapproved.

## Latest active revision checkpoint — 2026-12-18T12:22:08.4192569+01:00
Topic 03 Q32 selects the first article. Mapping disclosed after preference: 01=B,02=C,03=A. Revision 01 prepared from selected article with tool/C#-project wording, bold introduction, retained useful example, contextual links and fewer low-value details/caveats. Factual review and rationale saved; originals and frozen bundle unchanged. Pending Q33: Keur je deze versie goed als publicatieklare referentie voor C# als script? Supersedes earlier pending questions. Two references approved; third reference and final findings still pending.
