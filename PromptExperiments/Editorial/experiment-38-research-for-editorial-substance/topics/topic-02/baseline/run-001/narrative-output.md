### Selected Story
Aspire 17 can export a running AppHost’s resource graph as Mermaid text, providing a way to include a compact diagram in a pull request. The central point is how this CLI capability makes the resource graph shareable in that setting, while the diagram represents resource references rather than every runtime or network interaction.

### Story Progression
- **Context:** Aspire applications have an AppHost resource graph that can be represented visually.
- **Development:** The `aspire describe --format mermaid` command exports a running AppHost’s graph as Mermaid text. To render it in a GitHub pull request, the text needs to be placed in a fenced code block marked `mermaid`; the command output does not include that wrapper.
- **Endpoint:** The exported diagram offers a way to share the AppHost resource graph in a pull request, with its scope limited to connections based on resource references.

### Critical Constraints
- Do not claim the diagram improves reviews or provides any other measured benefit.
- Do not imply that the graph depicts all runtime behavior or network calls.