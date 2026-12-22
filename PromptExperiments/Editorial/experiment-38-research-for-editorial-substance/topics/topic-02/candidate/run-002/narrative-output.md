### Selected Story
Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. That text can be placed in a pull-request description, where GitHub renders Mermaid diagrams, giving Aspire users a documented way to share the graph in that context. The central point is the path from a resource-graph export to an embeddable pull-request diagram—not a claim about what the diagram achieves.

### Story Progression
- **Context:** Aspire applications have a resource graph associated with a running AppHost; establish this as the subject of the diagram.
- **Development:** Explain that the Aspire CLI can output this graph as Mermaid text, which can be added to a pull-request description in a fenced block labeled `mermaid` for GitHub to render.
- **Endpoint:** Clarify that this is a concrete sharing use for the exported graph, without claiming a particular effect on pull-request review or discussion.

### Critical Constraints
- Do not describe the graph as a complete architecture diagram or a record of runtime interactions; it is based on resource references.
- Do not claim that using the diagram improves review, onboarding, discussion, or any other outcome.