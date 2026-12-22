### Selected Story
Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. The export can be included in a pull-request description, where GitHub renders Mermaid when the text is placed in a fenced code block labelled `mermaid`. The central point is the connection between a CLI export and a shareable diagram of an application’s resource relationships.

### Story Progression
- **Context:** Aspire’s resource graph represents relationships among the resources in a running AppHost.
- **Development:** Aspire 17 can output that graph as Mermaid text, which can be added to a pull-request description and rendered by GitHub using a `mermaid` code fence.
- **Endpoint:** The command provides a documented way to share a resource-graph diagram in a pull request.

### Critical Constraints
- Do not claim that including the diagram improves reviews or provides any measured benefit.
- Do not present the resource graph as a trace of all runtime calls or as proof that it answers a reviewer’s question.