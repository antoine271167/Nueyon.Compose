# Article comparison

Evidence paths use the conventions in evidence-index.md. Original variants, presentation copies and approved references are separate artifacts.

## Observed scale
Whitespace-token counts below are the recorded descriptive counts from E36/experiment-36.md §5; they include Markdown/code/links and do not measure reading time.

| Topic | A, direct without profile | B, direct with original E35 profile | C, production Article | Approved reference |
|---|---:|---:|---:|---:|
| IDecisionClient | 887 | 626 | 95 | 376 |
| Aspire/Mermaid | 602 | 417 | 81 | 385 |
| C# file-based apps | 866 | 504 | 71 | 370 |

The references are substantially shorter than A and fuller than C. More length alone cannot meet this target.

## T01 — IDecisionClient
A explains the API, types, ticket task and providers, but spends substantial space on caveats, versions and documentation-reporting. Its heading "Kansen zijn geen garanties" and repeated precision warnings illustrate the attention problem. Q03 calls it a blog summary and too long; Q05 rejects sample framework detail.

B starts with "Een supportticket moet naar de juiste categorie" and connects questions to application logic. Q10 explicitly prefers its human-feeling style, but rejects "het is geen bewijs van algemene nauwkeurigheid", repetitive probability caveats and excess experimental-status attention. The profile did not automatically prevent defensive writing.

C begins "IDecisionClient is a typed .NET abstraction" and concludes with the decision/chat distinction. It retains a narrow definition while losing tickets, use routes, links and the application interaction. Q07 calls it documentation-like with missing context; Q09 specifically requests high-level components and interactions. These deficits exist in English C, before translation.

The approved reference retains B's topic/title and application relevance, develops a concise component flow, reduces inventory/caveats and adds contextual links. The opening "Ik kwam een ... blogartikel" is refinement after Q11; the exact type links are later verified supplementation after Q12, not omitted original URLs.

## T02 — Aspire/Mermaid
A includes export, background, example diagram and references. It also details case sensitivity, identifiers, hidden resources, stderr and multiple exclusions. Q20 finds it clear/natural but somewhat long; A is not globally poor writing.

B connects a PR architecture picture to an export operation. It explains components and gives the full redirected command and GitHub wrapper. Q15–Q17 judge the prose natural and length right. It still includes low-value completeness/measurement counterpoints and no concrete four-node diagram. The final reference adds that illustration and a cache-change PR, while removing low-value detail.

C retains "place the text inside a fenced code block labelled mermaid" and a bare export command. It omits the diagram, file redirection, definitions, concrete change scenario, links and refresh boundary. Q18 calls the presentation a small side note. Awkward resourcegrafiek terminology partly belongs to Dutch presentation, not necessarily English Compose. The translation's documented verb correction is not production evidence.

Approved revisions improve resourceoverzicht, proberen and startpunt, and directly say when the feature is handy. These exact vocabulary changes are participant-guided refinements, not a universal technical-term blacklist.

## T03 — C# file-based apps
A and B both contain the JSON formatting illustration, invocation, package directive and conversion route from the common bundle. A adds many CLI/directive/environment mechanics. Q31 rejects alternate invocation details and completeness/recency disclaimers. B is preferred in Q32; Q29 confirms its example is sufficient, Q28 rejects its cache-speed caveat.

C explains generated configuration and compilation, then repeats that this is not a new interpreter. It contains neither an invocation nor JSON/task illustration, package/conversion route or links. Q30 rejects title jargon and almost everything that makes the article useful. This original C was already Dutch; translation cannot explain its deficits.

The reference keeps B's JSON code and main invocation, develops a direct explanation, uses tool and C#-project, and removes disproportionate qualifications. The added System.Text.Json overview link is later supplementation; the underlying example was frozen before all conditions.

## Boundaries on attribution
- A/B share source bytes, model/configuration policy and general task, with one profile difference; each is a single sample. B preference is repeated local evidence, not repeatability or causality.
- C differs in workflow, structured responses, history of selection, final-format handling and unexposed per-call telemetry. Workflow first composes LinkedInPost; E36 separately calls unchanged Article Compose on the same captured Narrative.
- T01/T02 C presentations are translations; original English omissions remain observable. T02 wording/formatting corrections are confounds. T03 avoids translation but still has format adaptation.
- References were interactively edited and sometimes supplemented with verified links. Compare original generations separately from approval improvements.
- Narrow factual fidelity and sparse substance can coexist. No model token cap or truncation cause is established by these artifacts.
