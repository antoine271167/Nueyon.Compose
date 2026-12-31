### Selected Story
Aspire 17’s `aspire describe --format mermaid` exports a running AppHost’s resource graph as Mermaid text. That gives developers a documented way to share a compact view of the graph in a pull request: the exported text can be placed in a GitHub `mermaid` code fence. The central point is the handoff from a running AppHost’s graph to an embeddable diagram, not a claim about the effect on review.

### Story Progression
- **Context:** Aspire can retrieve resource information from a running AppHost, including its resource graph and references.
- **Development:** The `aspire describe` command can export that graph as Mermaid text; in a GitHub pull request, the text can be wrapped in a fenced code block labeled `mermaid` to render as a diagram.
- **Endpoint:** The export offers a compact, shareable representation of the AppHost resource graph for a PR, without establishing any particular review outcome.

### Supporting Material
- Export example: `aspire describe --format Mermaid > resources.mmd`. `aspire describe` retrieves resource information from a running AppHost; Mermaid output is diagram text without Markdown code fences. [Aspire CLI reference, “Description,” “Options,” and “Export a resource graph as Mermaid diagram source”: https://aspire.dev/reference/cli/commands/aspire-describe/]
- GitHub renders Mermaid in pull requests and other supported locations. To render the exported text in a GitHub description, enclose it in a fenced code block labeled `mermaid`; the Aspire command does not add that wrapper. [GitHub Docs, “Creating diagrams”: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams; Aspire CLI reference: https://aspire.dev/reference/cli/commands/aspire-describe/]
- The Aspire announcement gives a pull-request description as one possible use for the export. [Aspire Blog, “Keep your agent current, without the repo clutter”: https://devblogs.microsoft.com/aspire/whats-new-aspire-17/]

### Critical Constraints
- Treat the PR workflow as an illustrative use, not evidence of a tested workflow or improved review process; do not claim time savings or other benefits.
- Describe the export as a per-invocation snapshot of AppHost resource references, not a complete view of runtime calls or the application’s full architecture.