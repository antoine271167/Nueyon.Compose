An Aspire AppHost's resource graph can be shared in a GitHub pull request as a rendered diagram.

In Aspire 17, `aspire describe --format mermaid` exports the running AppHost's graph as Mermaid text. To have GitHub render it, wrap the output in a fenced code block labelled `mermaid`:

```mermaid
... exported Mermaid text ...
```

The resulting diagram shows the AppHost's resource references, ready to include in the pull request.