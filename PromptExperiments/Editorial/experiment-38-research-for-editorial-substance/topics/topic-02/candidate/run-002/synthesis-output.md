### Central insight
Aspire 17 documents a way to export a running AppHost’s resource graph as Mermaid text for possible use as a diagram in a pull-request description; the sources illustrate this use but do not report a tested or measured outcome.

### Evidence
1. Aspire 17’s announcement says `aspire describe --format mermaid` prints a running application’s resource graph as Mermaid text.
2. The announcement names pull-request descriptions as one possible use of the export.
3. GitHub renders Mermaid diagrams in pull requests when the diagram text is placed in a fenced code block labeled `mermaid`.

### What the narrative should emphasize
Keep the story centered on the documented path from an Aspire resource-graph export to a diagram that can be included in a pull request. Present this as an available sharing use, not evidence that it improves review or produces another measured benefit. Explain the documented actors’ direction rather than prescribing an approach for readers.

### What should be de-emphasized
Presentations, coding-agent overviews, dashboard export, command options beyond what is needed to establish the PR use, and the broader Aspire workflow are not needed for this story.

### Gaps and uncertainty
The pull-request workflow is illustrative: the sources provide no executed PR example, benchmark, or evidence of improved review, onboarding, or discussion outcomes. The exported graph is based on resource references, not a trace of actual runtime calls, so do not describe it as a complete architecture diagram or a record of runtime interactions.