### Central insight
Aspire 17 can export a running AppHost’s resource graph as Mermaid text, giving developers a documented way to include that graph in a pull request; the sources present this as a possible use, not a demonstrated review benefit.

### Evidence
1. Aspire 17’s announcement says `aspire describe --format mermaid` prints a running application’s resource graph as Mermaid and mentions pull-request descriptions as a possible use. [F01]
2. The CLI reference documents the command and its Mermaid diagram-text output. GitHub renders Mermaid in pull requests when it is wrapped in a fenced code block marked `mermaid`; Aspire’s output does not include that wrapper. [F02, F04, F08]
3. The exported graph represents the AppHost resource graph; its connections are based on resource references, not a trace of all runtime or network calls. [F05]

### What the narrative should emphasize
Center the story on the specific capability and its documented pull-request use. The code-block requirement can clarify what is needed to display the exported text in GitHub. Describe the actors’ stated use case rather than prescribing a workflow or claiming that the diagram improves reviews.

### What should be de-emphasized
Other mentioned uses, such as presentations and coding-agent overviews, and the dashboard’s separate export capability are unnecessary to this focused story. Avoid expanding the resource graph into a claim that it depicts all application behavior.

### Gaps and uncertainty
The pull-request scenario is illustrative, not a reported test. The sources establish no review improvement, time saving, or other measured benefit.