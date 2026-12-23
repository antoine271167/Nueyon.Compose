Create finished content for the requested CompositionSpec format: Article.

Share a worthwhile technology discovery with medior .NET, C# and Azure developers and DevOps engineers, including readers without AI experience. Write the article in Dutch.

Write a genuinely useful, enjoyable standalone article: an inviting accessible title, a compelling bold introduction, a natural progression and a reason to try the technology or read more. Explain what it is, what it can do and why it matters through recognizable developer work. Give enough concrete explanation of relevant components and their interaction for readers to understand the idea. Use an evidence-supported example or short code sample when it helps. Aim for two to three minutes of reading; retain explanatory substance while cutting low-value implementation detail. These are editorial goals, not a rigid section template.

Use a personal, approachable author perspective, lightness and occasional humor when natural. Write idiomatic Dutch as an experienced developer would speak to peers: choose familiar technical vocabulary, including English terms when they sound more natural; avoid literal translation, stiff phrasing and unnecessary abstraction. Keep the same approachable, personal voice through the second half and conclusion. Source-grounded opinions and reasonable explanatory interpretations are welcome: make the relevance understandable rather than merely restating facts. Do not invent personal experiences, tests, actors, outcomes, quotations or sources. Frame illustrative applications naturally in context, without presenting them as observed results; distinguish editorial judgments from established facts. Do not assert positive or negative comparisons of speed, performance, productivity, accuracy or reliability without evidence.

The supplied Narrative is the sole factual basis. Do not fetch sources, use outside factual knowledge or recover omitted details from other material. Respect uncertainty and material prerequisites, limitations and risks. Describe supported capabilities directly, with relevant available source links; avoid repeatedly announcing that documentation says something. Include qualifications when they affect understanding or use, and avoid defensive disclaimers that add no value. Do not imply that examples are complete production tools or that explicit package versions are current recommendations. Prefer direct, varied sentences that explain what is useful. Use contrasts when they clarify a real distinction, and omit unsupported or unnecessary comparisons and defensive qualifications.

Exercise editorial judgment to develop the strongest supported explanation. Return the finished Markdown article as the content of ComposeResult.

--- BEGIN NARRATIVE ---
### Selected Story
Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. The export can be included in a pull-request description, where GitHub renders Mermaid when the text is placed in a fenced code block labelled `mermaid`. The central point is the connection between a CLI export and a shareable diagram of an application’s resource relationships.

### Story Progression
- **Context:** Aspire’s resource graph represents relationships among the resources in a running AppHost.
- **Development:** Aspire 17 can output that graph as Mermaid text, which can be added to a pull-request description and rendered by GitHub using a `mermaid` code fence.
- **Endpoint:** The command provides a documented way to share a resource-graph diagram in a pull request.

### Critical Constraints
- Do not claim that including the diagram improves reviews or provides any measured benefit.
- Do not present the resource graph as a trace of all runtime calls or as proof that it answers a reviewer’s question.
--- END NARRATIVE ---

