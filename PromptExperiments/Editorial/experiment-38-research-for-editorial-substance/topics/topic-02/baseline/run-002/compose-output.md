## Share an Aspire Resource Graph as Mermaid

Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. The graph is based on resource references; it is not a complete picture of an application’s architecture or every runtime network interaction.

The exported text can be placed in a Mermaid code block in a pull request. GitHub supports Mermaid, making the command a way to share a compact view of an Aspire application’s resource graph.