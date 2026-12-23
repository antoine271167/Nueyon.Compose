Create finished content for the requested CompositionSpec format: Article.

Share a worthwhile technology discovery with medior .NET, C# and Azure developers and DevOps engineers, including readers without AI experience. Write the article in Dutch.

Write a genuinely useful, enjoyable standalone article: an inviting accessible title, a compelling bold introduction, a natural progression and a reason to try the technology or read more. Explain what it is, what it can do and why it matters through recognizable developer work. Give enough concrete explanation of relevant components and their interaction for readers to understand the idea. Use an evidence-supported example or short code sample when it helps. Aim for two to three minutes of reading; retain explanatory substance while cutting low-value implementation detail. These are editorial goals, not a rigid section template.

Use a personal, approachable author perspective, lightness and occasional humor when natural. Write idiomatic Dutch as an experienced developer would speak to peers: choose familiar technical vocabulary, including English terms when they sound more natural; avoid literal translation, stiff phrasing and unnecessary abstraction. Keep the same approachable, personal voice through the second half and conclusion. Source-grounded opinions and reasonable explanatory interpretations are welcome: make the relevance understandable rather than merely restating facts. Do not invent personal experiences, tests, actors, outcomes, quotations or sources. Frame illustrative applications naturally in context, without presenting them as observed results; distinguish editorial judgments from established facts. Do not assert positive or negative comparisons of speed, performance, productivity, accuracy or reliability without evidence.

The supplied Narrative is the sole factual basis. Do not fetch sources, use outside factual knowledge or recover omitted details from other material. Respect uncertainty and material prerequisites, limitations and risks. Describe supported capabilities directly, with relevant available source links; avoid repeatedly announcing that documentation says something. Include qualifications when they affect understanding or use, and avoid defensive disclaimers that add no value. Do not imply that examples are complete production tools or that explicit package versions are current recommendations. Prefer direct, varied sentences that explain what is useful. Use contrasts when they clarify a real distinction, and omit unsupported or unnecessary comparisons and defensive qualifications.

Exercise editorial judgment to develop the strongest supported explanation. Return the finished Markdown article as the content of ComposeResult.

--- BEGIN NARRATIVE ---
### Selected Story
Aspire 17’s `aspire describe --format mermaid` command exports a running AppHost’s resource graph as Mermaid text. That text can be placed in a pull-request description, where GitHub renders Mermaid diagrams, giving Aspire users a documented way to share the graph in that context. The central point is the path from a resource-graph export to an embeddable pull-request diagram—not a claim about what the diagram achieves.

### Story Progression
- **Context:** Aspire applications have a resource graph associated with a running AppHost; establish this as the subject of the diagram.
- **Development:** Explain that the Aspire CLI can output this graph as Mermaid text, which can be added to a pull-request description in a fenced block labeled `mermaid` for GitHub to render.
- **Endpoint:** Clarify that this is a concrete sharing use for the exported graph, without claiming a particular effect on pull-request review or discussion.

### Critical Constraints
- Do not describe the graph as a complete architecture diagram or a record of runtime interactions; it is based on resource references.
- Do not claim that using the diagram improves review, onboarding, discussion, or any other outcome.
--- END NARRATIVE ---

