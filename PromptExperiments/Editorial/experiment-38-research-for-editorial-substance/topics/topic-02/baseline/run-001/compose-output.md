## Share an Aspire AppHost Resource Graph in a Pull Request

Aspire 17 can export a running AppHost’s resource graph as Mermaid text with `aspire describe --format mermaid`. The exported text can be used to include a compact diagram in a GitHub pull request.

To render it there, place the command’s output inside a fenced code block marked `mermaid`. The command does not include that wrapper, so it must be added separately.

The diagram shows connections based on resource references. It does not represent every runtime interaction or network call.