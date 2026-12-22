### Central insight
Aspire 17 documents a way to export a running AppHost’s resource graph as Mermaid text, with pull-request descriptions named as one possible place to share the diagram.

### Evidence
1. Aspire 17 says `aspire describe --format mermaid` prints a running application’s resource graph as Mermaid and names pull-request descriptions as a possible use; these are stated uses, not measured results. [S1]
2. The CLI reference documents `aspire describe --format Mermaid` for retrieving a running AppHost’s resource graph. [S2]
3. **Optional practical detail:** GitHub renders Mermaid in pull requests, but the exported text must be placed in a fenced code block labelled `mermaid`. [S2][S4]

### What the narrative should emphasize
Center the story on the documented connection between the CLI export and sharing a resource-graph diagram in a pull request. The GitHub formatting detail may clarify how the example works, but need not become a separate topic. Explain this as Aspire’s documented use case, not as a recommendation to readers or a claim that it improves reviews.

### What should be de-emphasized
Presentations and coding-agent overviews are other named uses, but are unnecessary to this focused pull-request story. Avoid expanding into a guide to the full CLI workflow or the broader Aspire resource model.

### Gaps and uncertainty
The sources do not report an executed pull-request workflow or measured benefits. The export represents resource relationships; it is not a trace of all actual runtime calls or evidence that the diagram answers a reviewer’s question.