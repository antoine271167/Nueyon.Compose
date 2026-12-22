### Facts
1. Aspire’s 17 November 2026 blog post by Maddy Montaquila says `aspire describe --format mermaid` can print a running application’s resource graph as Mermaid; it names a pull-request description, presentation, and coding-agent overview as possible uses. The dashboard can also export the graph. [F01; S1]
2. Aspire defines an app’s services, databases, containers, and dependencies in code; an AppHost is the project that composes the app. `aspire describe` works with a running AppHost and retrieves its resource data. [F02; S2]
3. The CLI reference documents `aspire describe --format Mermaid > resources.mmd`. The default output is a table; Mermaid output is diagram text in a `flowchart LR`, without surrounding Markdown code fences. Format names are case-insensitive. [F04; S2]
4. The Mermaid export represents the AppHost resource graph: it uses fixed node identifiers, escaped resource labels, and directed connections based on resource references. These connections are not a trace of all actual runtime network calls. [F05; S2]
5. A suitable AppHost must be running; `--apphost` can select a specific AppHost, and `--include-hidden` can include hidden resources. References to resources outside the selected set are omitted. [F06; S2]
6. Each export is a snapshot; Mermaid output does not support `--follow`. The graph omits parameters, endpoints, configuration values, and resource status. The exported file is not automatically updated. [F07; S2]
7. GitHub renders Mermaid in pull requests and other supported locations when the definition is placed in a fenced code block labeled `mermaid`. Since Aspire’s export has no surrounding code fence, one must be added when pasting it into a GitHub description. [F08; S4, S2]
8. The source describes a PR workflow—start the AppHost, export the graph, and include the diagram in the PR explanation—as an illustrative scenario, not an executed test. It reports no benchmark, time savings, or full architecture review. [F09, F11]

### Interpretations
1. Taken together, Facts 1–3 and 7 establish a documented route from an Aspire resource graph to a Mermaid diagram that can be shared in a pull request; they do not establish a measured benefit. [Facts 1–3, 7–8]

### Unknowns
- The sources do not establish that the illustrative PR workflow was carried out, how often developers use it, or whether it improves review, onboarding, or development time. [Facts 1, 8]
- The sources do not establish that the exported graph captures every aspect of an application’s architecture or actual runtime interactions; the documented resource-reference basis and omissions are specified in Facts 4 and 6.

### Development sequence
The documented, illustrative workflow is: run a suitable AppHost, export its resource graph as Mermaid text, add a Mermaid code fence where required, and share or render the diagram in a pull request. This is a described workflow, not a reported completed event. [Facts 2–3, 5, 7–8]

### Editorial relevance
Facts 1–3 and 7 support the CLI capability and sharing use case; Facts 4–6 delimit what the export represents and includes; Fact 8 and the Unknowns preserve the evidence limits on the illustrative PR example and its benefits.