# Exporting an Aspire Resource Graph to a Pull Request

Aspire 17 can export the resource graph of a running AppHost as Mermaid text with `aspire describe --format mermaid`. The graph represents resource references.

The command outputs Mermaid text without a Markdown wrapper. To render it as a diagram in a GitHub pull request, place the text inside a fenced code block labelled `mermaid`. With that wrapper added, the exported graph can be shared in the pull request as a diagram.