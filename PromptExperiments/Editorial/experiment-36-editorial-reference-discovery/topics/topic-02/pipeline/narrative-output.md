### Selected Story
Aspire 17’s `aspire describe --format mermaid` exports a running AppHost’s resource graph as Mermaid text, creating a way to share the diagram in a pull request. The practical step is that GitHub needs the text wrapped in a fenced code block labelled `mermaid` to render it; the export itself does not include that wrapper. The reader should understand how the export can be used in a pull request and what the diagram represents.

### Story Progression
- **Context:** An Aspire AppHost has a resource graph, and Aspire 17 can export that graph in Mermaid format.
- **Development:** The command outputs Mermaid diagram text. To render it in a GitHub pull request, the text needs a fenced code block labelled `mermaid` around it.
- **Endpoint:** With that wrapper added, the exported graph can be shared in a pull request as a diagram of resource references.

### Critical Constraints
- Do not claim that sharing the diagram improves reviews, understanding, or saves time; the pull-request example is illustrative, not a measured outcome.
- Do not describe the diagram as a view of all runtime network traffic.