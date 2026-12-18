### Facts
1. Aspire's 17 November 2026 blog post by Maddy Montaquila describes `aspire describe --format mermaid` as printing a running application's resource graph in Mermaid; it cites pull-request descriptions, presentations, and coding-agent context as uses. The dashboard can also export the graph. [F01; S1]
2. The CLI reference documents `aspire describe --format Mermaid > resources.mmd`: `aspire describe` works with a running AppHost, and Mermaid format outputs diagram text rather than the default table. The format name is case-insensitive; output is a `flowchart LR` without surrounding Markdown fences. [F02, F04; S2]
3. The exported graph represents the AppHost resource graph. Its directed connections are based on resource references, not a network-traffic trace of all actual runtime calls. [F05; S2]
4. GitHub renders Mermaid in pull requests and other supported locations when the definition is inside a fenced code block labelled `mermaid`. Since Aspire's export omits that wrapper, it must be added when pasting the text into a GitHub description. [F08; S2, S4]
5. The documented pull-request workflow-start the AppHost, export its graph, and include the diagram with an explanation-is illustrative, not a reported execution or measured result. The source bundle reports no test, benchmark, time saving, or complete architecture review. [F09, F11; S1-S4]
6. The export is a per-invocation snapshot; Mermaid format does not support `--follow`. Parameters, endpoints, configuration values, and resource status are not included. Hidden resources can be included with `--include-hidden`; references to resources outside the chosen selection are omitted. [F06-F07; S2]

### Interpretations
1. The command provides a documented way to turn a running AppHost's resource-reference graph into shareable Mermaid source, but the diagram should not be presented as a complete account of runtime behavior. [Facts 2-4, 6]

### Unknowns
- The sources do not establish that using the diagram improves review, onboarding, understanding, or saves time; they provide no measured outcome or independent test. [Facts 5]
- The exact resources and connections in any particular diagram depend on that application's AppHost and the selected resources; the illustrative examples are not actual captured exports. [Facts 3, 6; F10]
- The sources do not establish that the snapshot stays current after export; it is not automatically updated. [Fact 6; F07]

### Development sequence
- In the explicitly illustrative pull-request scenario: start the AppHost, export its resource graph as Mermaid text, add the required Mermaid Markdown fence when placing it in a GitHub description, and have GitHub render it. This is a documented workflow illustration, not a reported completed test. [Facts 2, 4, 5; F09]

### Editorial relevance
Facts 1-6; Interpretation 1.
