# Frozen selection and provenance

The authoritative archive is [Experiment 34](../experiment-34-newsworthiness-idea-selection/README.md) at the preparation baseline `ca024a71aadaf619c39c6c3611ebd702f508d057`. Its `dataset-manifest.csv` contains PowerShell dictionary-property columns in place of source records. `inventory.json` contains the usable source IDs, snapshot paths, dates, URLs and SHA-256 hashes, corroborated by the source lock and snapshot headers.

The [Experiment 31 report](../../Compose/experiment-31-technology-discovery-editorial-benchmark/report.md) recorded stronger relative preference but little change in curiosity. The [Experiment 32 report](../../Compose/experiment-32-developer-value-evidence-preservation/report.md) recorded greater specificity and reader value with only a small curiosity change. The [Experiment 33 report](../../Compose/experiment-33-developer-relevance-editorial-angle/report.md) recorded no meaningful gain from adding an organizing question. The [Experiment 34 report](../experiment-34-newsworthiness-idea-selection/report.md) established eight distinct Idea pairs, with one Q meeting its stronger-Idea criterion and no human judgments available. The eight subjects are included irrespective of that criterion.

## Source and Article selection

| Subject | Rationale |
| --- | --- |
| Visual Studio extension compatibility | Eligible pair about SDK and Marketplace compatibility |
| Cross-platform decision matrix | Eligible pair about an app experiment and architecture |
| Azure Speech LLM 11-2026 | Eligible pair about a model release and API behavior |
| Azure SQL Database container | Eligible pair about a public preview and local testing |
| Visual Studio settings | Eligible pair covering a November release and an Insiders feature |
| Enterprise Live Migrations | Eligible pair about general availability and migration scope |
| VSLive! subscriber benefit | Eligible pair about training and an eligibility-bound offer |
| Azure Repos Git guidance | Eligible pair about operational guidance |
| NuGet.org staged publishing | Source-only package publishing release and an opt-in workflow, with no distinct frozen Q |
| Microsoft Agent Framework builder skills | Required source-only historical anchor, with no Experiment 34 downstream run |

The operator-authored freeze input is `Data/selection.json`. Neutral blurbs reuse Experiment 34’s human packet where accurate, and otherwise draw from the full verified snapshots. Release status and availability are historical. The source verifier reproduces the archive’s excerpt rule for downstream Research inputs over 16,000 UTF-16 code units. The eight paired sources cover the archive’s N1 through N3 classes. All eight eligible pair subjects are included. Draw 1 was chosen as the shared earliest eligible draw. Historical quality ratings played no role in the subject or Article eligibility filter.

P maps to the accepted production `result.json[0]` and its validation trace. Q maps to the selected, valid alternative token and Idea in `ideas/selections.json`, with the full Idea matched against `ideas/alternatives/<source>/result.json.candidates`. Both Ideas are matched field for field to the draw’s Research input. The public dataset copies the exact decoded string from each selected `pipeline/<run>/compose/result.json.content`. No selected draw has an appended fixed source footer. The display renders the original Article headings, paragraphs and inline formatting.

The manifest records four non-reader-facing JSON deliveries and the two consumed F2 adjudications, including the lost ELM data-residency condition and the Speech API-wide default claim. No excluded output appears in any pair. The private key gives the archived paths, source evidence, conditions and exact historical reviews for the selected draws. X/Y are assigned per evaluation and recovered by joining the exported assignment IDs to the private key.
