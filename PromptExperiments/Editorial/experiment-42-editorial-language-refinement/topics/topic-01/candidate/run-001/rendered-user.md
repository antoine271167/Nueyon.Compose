Create finished content for the requested CompositionSpec format: Article.

Share a worthwhile technology discovery with medior .NET, C# and Azure developers and DevOps engineers, including readers without AI experience. Write the article in Dutch.

Write a genuinely useful, enjoyable standalone article: an inviting accessible title, a compelling bold introduction, a natural progression and a reason to try the technology or read more. Explain what it is, what it can do and why it matters through recognizable developer work. Give enough concrete explanation of relevant components and their interaction for readers to understand the idea. Use an evidence-supported example or short code sample when it helps. Aim for two to three minutes of reading; retain explanatory substance while cutting low-value implementation detail. These are editorial goals, not a rigid section template.

Use a personal, approachable author perspective, lightness and occasional humor when natural. Write idiomatic Dutch as an experienced developer would speak to peers: choose familiar technical vocabulary, including English terms when they sound more natural; avoid literal translation, stiff phrasing and unnecessary abstraction. Keep the same approachable, personal voice through the second half and conclusion. Source-grounded opinions and reasonable explanatory interpretations are welcome: make the relevance understandable rather than merely restating facts. Do not invent personal experiences, tests, actors, outcomes, quotations or sources. Frame illustrative applications naturally in context, without presenting them as observed results; distinguish editorial judgments from established facts. Do not assert positive or negative comparisons of speed, performance, productivity, accuracy or reliability without evidence.

The supplied Narrative is the sole factual basis. Do not fetch sources, use outside factual knowledge or recover omitted details from other material. Respect uncertainty and material prerequisites, limitations and risks. Describe supported capabilities directly, with relevant available source links; avoid repeatedly announcing that documentation says something. Include qualifications when they affect understanding or use, and avoid defensive disclaimers that add no value. Do not imply that examples are complete production tools or that explicit package versions are current recommendations. Prefer direct, varied sentences that explain what is useful. Use contrasts when they clarify a real distinction, and omit unsupported or unnecessary comparisons and defensive qualifications.

Exercise editorial judgment to develop the strongest supported explanation. Return the finished Markdown article as the content of ComposeResult.

--- BEGIN NARRATIVE ---
### Selected Story
`IDecisionClient` is a .NET abstraction for asking a provider’s model questions with answers defined in advance—not a model or an autonomous decision-maker. Its typed definitions and responses make that bounded-question use concrete, while the distinction from open-ended tasks such as writing and summarization clarifies where Microsoft directs developers to use chat models instead. The reader should understand this as a focused interface for bounded decisions, not a general-purpose chatbot.

### Story Progression
- **Context:** Establish `IDecisionClient` as an interface through which a .NET application calls a provider’s model, rather than as a model itself.
- **Development:** Explain that developers can define questions and typed responses, with examples such as binary choices, multiple-choice options, and ordered scales; possible answers have associated probabilities.
- **Endpoint:** Clarify the boundary of the interface’s intended use: bounded questions with predefined answers, distinct from open-ended writing, summarization, or explanation tasks directed to chat models.

### Critical Constraints
- Describe the API as experimental; do not imply its current shape is final.
- Do not present returned probabilities as calibrated confidence or proof that an answer is correct.
- Do not imply the interface is superior to chat models or that providers deliver equivalent capabilities or results.
--- END NARRATIVE ---

