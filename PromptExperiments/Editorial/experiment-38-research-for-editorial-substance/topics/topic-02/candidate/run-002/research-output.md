### Facts
1. Aspire’s announcement of version 17, published by Maddy Montaquila on 17 November 2026, says `aspire describe --format mermaid` can print a running application’s resource graph as Mermaid. It names pull-request descriptions, presentations, and compact overviews for coding agents as possible uses; the dashboard can also export the graph. [F01; S1](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/)
2. An Aspire AppHost composes an application’s services, databases, containers, and dependencies in code. `aspire describe` retrieves resource information for a running AppHost; a suitable AppHost must be running, and `--apphost` can select one. [F02, F06; S2](https://aspire.dev/reference/cli/commands/aspire-describe/)
3. The CLI reference gives `aspire describe --format Mermaid > resources.mmd` as an export example. The default output is a table; Mermaid output is diagram text in a `flowchart LR` format, without surrounding Markdown code fences. Format names are case-insensitive. [F04; S2](https://aspire.dev/reference/cli/commands/aspire-describe/)
4. The export represents the AppHost resource graph: it uses resource identifiers and escaped labels, with directed edges based on resource references. These edges are not a trace derived from network traffic of all actual runtime calls. [F05; S2](https://aspire.dev/reference/cli/commands/aspire-describe/)
5. GitHub renders Mermaid in places including pull requests. To use Aspire’s exported text in a GitHub description, enclose it in a fenced code block labeled `mermaid`. [F08; S4](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
6. A source-supported illustrative workflow is: start the AppHost, export its graph, and include the diagram with a pull-request explanation; GitHub or another Mermaid renderer can display it. This is an illustration based on documented capabilities, not a reported test or measured benefit. [F09; S1–S4](https://devblogs.microsoft.com/aspire/whats-new-aspire-17/) [CLI reference](https://aspire.dev/reference/cli/commands/aspire-describe/) [Mermaid Quickstart](https://mermaid.js.org/intro/) [GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
7. The export is a snapshot per invocation and does not support `--follow`. It omits parameters, endpoints, configuration values, and resource status; references to resources outside the selected resource set are omitted, and hidden resources require `--include-hidden` to be included. It is not an automatically updated document. [F06–F07; S2](https://aspire.dev/reference/cli/commands/aspire-describe/)
8. Mermaid converts text diagram definitions into visual diagrams, so Aspire’s exported text can serve as diagram source. [F03; S3](https://mermaid.js.org/intro/)

### Interpretations
1. Facts 3 and 5 establish a documented path from a running AppHost’s resource model to a shareable, rendered pull-request diagram; they do not establish that the diagram captures every aspect of application behavior.

### Unknowns
- The sources provide no executed pull-request example, benchmark, time-savings measurement, or evidence that the diagram improves review, onboarding, or discussion outcomes. The PR workflow is illustrative only. [F06, F09, F11]
- The export’s omissions and resource-reference basis mean the sources do not establish that it is a complete architecture diagram or a record of actual runtime interactions. [F05–F07]
- How useful the diagram is depends on the question it is meant to answer; the sources do not assess usefulness for particular applications or audiences. [F11]

### Development sequence
- In the documented illustrative workflow: run the AppHost, export its resource graph as Mermaid text, then wrap the text in a `mermaid` code fence when placing it in a GitHub pull-request description so GitHub can render it. [Facts 2–6]

### Editorial relevance
- Core capability and sharing use: Facts 1–5.
- Appropriate PR example and evidence limits: Facts 6; Unknowns.
- Scope and caveats for describing the diagram: Facts 4, 7–8; Unknowns.