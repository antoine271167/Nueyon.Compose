## Share an Aspire Resource Graph in a Pull Request

Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. The graph represents relationships among the AppHost’s resources.

Add the exported text to a pull-request description inside a fenced code block labelled `mermaid`, and GitHub renders it as a diagram. The command provides a way to share an application’s resource relationships in a pull request.