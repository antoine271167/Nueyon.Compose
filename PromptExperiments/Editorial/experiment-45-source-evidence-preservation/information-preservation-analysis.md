# Information preservation
Metrics below describe lexical evidence-item screening against frozen inventory (not calibrated semantic accuracy); URL identity is exact literal presence. Both repetitions per subject, 12 fresh validation outputs per stage. 36 E and 60 U item opportunities, 34 URL opportunities including optional references.
| Stage | Essential | Useful | Source URLs |
|---|---:|---:|---:|
| Research | 36/36 | 58/60 | 33/34 |
| Actual filtered SynthesisInput | 35/36 | 58/60 | 33/34 |
| Synthesis | 35/36 | 38/60 | 30/34 |
| Narrative | 33/36 | 33/60 | 30/34 |
| Actual Compose input | 33/36 | 33/60 | 30/34 |
| Article | 29/36 | 27/60 | 28/34 |

The actual filter lost no URLs. C run-002 loses explicit csproj absence lexical match at filter boundary (Research Facts did not explicitly state it; source does); Selected Idea restates it, and Narrative/Compose correctly conveys it. C both runs: exact JSON code and invocation retained in Research and filtered input, deliberately omitted by Synthesis; Narrative and Compose cannot supply missing code without reconstructing. X both validation runs: Synthesis actually preserves .NET 10 SDK. Frozen E44 Narrative loses it in both runs, in contrast to comparative Synthesis candidate runs which already omitted it. Thus Synthesis and Narrative remain variable bottlenecks for prerequisites, requiring attention before universal Compose-only freeze. T run-001 includes timer cleanup in Narrative and Compose input, article drops Stop; run-002 contains cleanup. V run-001 lexical E shortfall is a wording proxy false negative: Narrative explicitly states data annotations and .ValidateDataAnnotations, startup timing versus instance access, and binding. D article 2/3 lexical E is also not a 1/3 factual failure: Dutch terms such as waarschijnlijkheid/afgebakend are imperfectly handled; the article explains closed/predefined answers and probabilities. For decisions use manual review and exact code/URL checks in addition to lexical screening.
No model output was manually rewritten. All source reference traces, per-item lexical results, raw inputs/outputs and validation articles preserved.
