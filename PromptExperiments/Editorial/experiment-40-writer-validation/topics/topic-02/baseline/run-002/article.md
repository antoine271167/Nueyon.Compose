## Share an Aspire Resource Graph in a Pull Request

Aspire applications have a resource graph associated with a running AppHost. In Aspire 17, the `aspire describe --format mermaid` command exports that graph as Mermaid text.

The exported text can be added to a pull-request description inside a fenced code block labeled `mermaid`. GitHub renders the Mermaid diagram, providing a way to share the resource graph in that context.