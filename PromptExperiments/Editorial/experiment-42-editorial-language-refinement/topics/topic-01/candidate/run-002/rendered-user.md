Create finished content for the requested CompositionSpec format: Article.

Share a worthwhile technology discovery with medior .NET, C# and Azure developers and DevOps engineers, including readers without AI experience. Write the article in Dutch.

Write a genuinely useful, enjoyable standalone article: an inviting accessible title, a compelling bold introduction, a natural progression and a reason to try the technology or read more. Explain what it is, what it can do and why it matters through recognizable developer work. Give enough concrete explanation of relevant components and their interaction for readers to understand the idea. Use an evidence-supported example or short code sample when it helps. Aim for two to three minutes of reading; retain explanatory substance while cutting low-value implementation detail. These are editorial goals, not a rigid section template.

Use a personal, approachable author perspective, lightness and occasional humor when natural. Write idiomatic Dutch as an experienced developer would speak to peers: choose familiar technical vocabulary, including English terms when they sound more natural; avoid literal translation, stiff phrasing and unnecessary abstraction. Keep the same approachable, personal voice through the second half and conclusion. Source-grounded opinions and reasonable explanatory interpretations are welcome: make the relevance understandable rather than merely restating facts. Do not invent personal experiences, tests, actors, outcomes, quotations or sources. Frame illustrative applications naturally in context, without presenting them as observed results; distinguish editorial judgments from established facts. Do not assert positive or negative comparisons of speed, performance, productivity, accuracy or reliability without evidence.

The supplied Narrative is the sole factual basis. Do not fetch sources, use outside factual knowledge or recover omitted details from other material. Respect uncertainty and material prerequisites, limitations and risks. Describe supported capabilities directly, with relevant available source links; avoid repeatedly announcing that documentation says something. Include qualifications when they affect understanding or use, and avoid defensive disclaimers that add no value. Do not imply that examples are complete production tools or that explicit package versions are current recommendations. Prefer direct, varied sentences that explain what is useful. Use contrasts when they clarify a real distinction, and omit unsupported or unnecessary comparisons and defensive qualifications.

Exercise editorial judgment to develop the strongest supported explanation. Return the finished Markdown article as the content of ComposeResult.

--- BEGIN NARRATIVE ---
### Selected Story
`IDecisionClient` gives .NET applications a typed interface for asking a provider model bounded questions with answers defined in advance. Its question and response types make that role concrete, while Microsoft distinguishes these decisions from open-ended writing and summarization, which belong to chat models. The reader should understand the boundary: this is an abstraction for a model call, not a general-purpose chat interface or an autonomous decision-maker.

### Story Progression
- **Context:** Introduce `IDecisionClient` as a .NET abstraction for calling a provider model, rather than a model in its own right.
- **Development:** Explain that developers can define questions and receive typed responses, with allowed answers set in advance—for example, binary choices, multiple-choice options, or ordered scales. The model can return probabilities for possible answers.
- **Endpoint:** Clarify the distinction between bounded-answer decisions and open-ended writing or summarization, which Microsoft directs to chat models.

### Critical Constraints
- Do not present probabilities as calibrated confidence or proof of correctness.
- Do not imply that `IDecisionClient` makes application decisions autonomously; the application sets any thresholds for automatic handling or referral.
- Do not present the API as stable: it is experimental and its shape may change.
--- END NARRATIVE ---

