### Central insight
Aspire 17 documents a CLI path for exporting a running AppHost’s resource graph as Mermaid text, making the graph shareable in contexts such as a pull request; the PR use is an illustration, not a demonstrated outcome.

### Evidence
1. Aspire’s blog says `aspire describe --format mermaid` can print a running application’s resource graph as Mermaid and names a pull-request description as one possible use. [F01]
2. The CLI reference documents the command’s Mermaid diagram-text output. The exported graph is based on resource references, not a trace of all runtime network calls. [F04, F05]
3. GitHub supports Mermaid in pull requests when the diagram is placed in a fenced code block labeled `mermaid`; Aspire’s output has no surrounding code fence. [F08]

### What the narrative should emphasize
Center the story on the documented export capability and its potential use for sharing a resource graph in a PR. The GitHub code-fence detail may clarify what pasting the output involves, but is optional. Explain Aspire’s documented capability rather than recommending a workflow or claiming it improves reviews.

### What should be de-emphasized
Presentations and coding-agent overviews are other named possibilities, but they are not needed for the PR-focused story. The dashboard’s graph export and command options are also outside the central point.

### Gaps and uncertainty
The PR workflow is illustrative; the sources do not establish that it was carried out or that it improves review, onboarding, or development time. Do not present the exported graph as a complete picture of application architecture or actual runtime interactions.