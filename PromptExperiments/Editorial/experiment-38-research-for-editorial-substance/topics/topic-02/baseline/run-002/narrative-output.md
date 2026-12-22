### Selected Story
Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. That gives developers a way to share a compact view of the graph in contexts such as a pull request, where the text can be placed in a Mermaid code block. The central point is the sharing capability, not a demonstrated change to how reviews work.

### Story Progression
- **Context:** An Aspire application’s resource graph can be represented as a diagram, and Aspire 17 provides a CLI command to export it as Mermaid text.
- **Development:** Connect that export to the PR use case: the text can be added to a pull request in a Mermaid code block, which GitHub supports.
- **Endpoint:** Keep the focus on the command as a way to share a resource graph; the PR example illustrates a possible use, rather than a measured result.

### Critical Constraints
- Describe the exported graph as based on resource references, not as a complete picture of application architecture or all runtime network interactions.
- Do not claim the PR use improves reviews, onboarding, or development time.