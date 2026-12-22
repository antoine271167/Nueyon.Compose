# Share an Aspire Resource Graph as Mermaid

Aspire 17’s `aspire describe --format mermaid` command exports the resource graph of a running AppHost as Mermaid text. The graph represents relationships among the AppHost’s resources.

The exported text can be added to a pull-request description inside a fenced code block labelled `mermaid`. GitHub renders the diagram from that block, providing a way to share an Aspire resource graph in a pull request.