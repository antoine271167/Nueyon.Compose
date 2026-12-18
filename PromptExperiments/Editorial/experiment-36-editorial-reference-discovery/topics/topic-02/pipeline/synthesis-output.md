### Central insight
Aspire 17’s `aspire describe --format mermaid` provides a way to export a running AppHost’s resource graph as Mermaid text that can be shared in a pull request.

### Evidence
1. The CLI reference documents `aspire describe --format Mermaid` for a running AppHost; Mermaid format outputs diagram text rather than the default table. [F02, F04]
2. Aspire’s blog names pull-request descriptions as one use for the exported graph. The described pull-request workflow is illustrative, not a reported execution or measured result. [F01, F09]
3. GitHub requires Mermaid text in a fenced code block labelled `mermaid` to render it in a pull request. Aspire’s export omits that wrapper, which must be added when pasting the text into a GitHub description. [F08]
4. The diagram represents the AppHost resource graph, with directed connections based on resource references—not a trace of all runtime network traffic. [F05]

### What the narrative should emphasize
Keep the story on the specific path from exporting the AppHost resource graph to sharing it in a pull request. The GitHub code-fence requirement is a useful practical detail. Explain the documented capability and use case, not a recommendation to readers or a claim that the diagram improves reviews.

### What should be de-emphasized
Presentations and coding-agent context are other cited uses, but are not needed for this pull-request-focused story. The dashboard export and additional CLI options are also outside its scope.

### Gaps and uncertainty
The sources report no test or measured outcome, so do not claim that sharing the diagram improves review, understanding, or saves time. The graph should not be described as a complete runtime-traffic view.