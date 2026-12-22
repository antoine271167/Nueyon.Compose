### Facts
1. Aspire 17’s announcement, by Maddy Montaquila on 17 November 2026, says `aspire describe --format mermaid` prints a running application’s resource graph as Mermaid; it mentions pull-request descriptions, presentations, and compact overviews for coding agents as possible uses. The dashboard can also export the graph. [F01; S1]
2. `aspire describe` retrieves resource information from a running AppHost. The CLI reference documents `aspire describe --format Mermaid > resources.mmd`; Mermaid output is diagram text in a `flowchart LR`, without Markdown code fences. The default output is a table, and format names are case-insensitive. [F02, F04; S2]
3. The exported graph represents the AppHost resource graph. Its directed connections are based on resource references, not a trace of all actual runtime or network calls. [F05; S2]
4. GitHub renders Mermaid in pull requests and other supported locations when the definition is placed in a fenced code block marked `mermaid`. Because Aspire’s export has no surrounding code block, that wrapper must be added when pasting it into a GitHub description. [F08; S2, S4]
5. The export is a snapshot per command invocation; Mermaid format does not support `--follow` and does not include parameters, endpoints, configuration values, or resource status. It is not an automatically updated document. [F07; S2]
6. A suitable AppHost must be running. `--apphost` can select a specific AppHost; `--include-hidden` can include hidden resources, and references outside the selected resource set are omitted. [F06; S2]
7. The source describes a PR workflow—start the AppHost, export the graph, and put the diagram with the explanation—as an illustrative scenario, not an executed test. It reports no benchmark, time saving, or complete architecture review; usefulness depends on what question the diagram is intended to answer. [F09, F11; S1–S4]

### Interpretations
1. The documented CLI output provides a way to prepare an AppHost resource graph for sharing in a pull request, subject to the export’s scope and GitHub’s Markdown wrapping requirement. [Facts 2–6]

### Unknowns
- The sources do not establish that sharing the diagram improves review, saves time, or communicates every aspect of an application’s architecture; the PR scenario is illustrative, and no such outcome was measured. [Facts 3, 7]
- They do not establish that a snapshot remains current after the export; the reference specifies that it is not automatically updated. [Fact 5]

### Development sequence
- In the explicitly illustrative workflow: start the AppHost, export its resource graph, then include the Mermaid definition with the PR explanation; for GitHub rendering, wrap the definition in a fenced `mermaid` code block. This is a documented usage sequence, not a reported execution. [Facts 4, 7]

### Editorial relevance
- Core capability and sharing use: Facts 1–4; scope and caveats: Facts 3, 5–7; limits on outcome claims: Unknowns.