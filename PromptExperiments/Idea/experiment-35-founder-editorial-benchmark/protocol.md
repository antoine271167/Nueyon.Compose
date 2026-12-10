# Evaluation protocol

Round 1 records news interest, novelty, source-opening intention and optional explanation. Round 2 records preference, two Article interest ratings, two click intentions and optional explanation. A skipped field is null and a screen never submitted is absent. Both are missing observations. Revisited pages show previously submitted answers. Decisions should reflect first impressions of the displayed material. The application observes stated click intention only.

A browser session starts with a server-generated 256-bit seed. SHA-256 rank ordering uses separate scopes for topic order, pair order and each pair’s sides. The persisted state and portable export contain the seed and the assignment. An import recomputes each order and side from the frozen dataset. The paper trail is an editorial study record. A user with filesystem access can inspect or edit local files, and a reader may recognize previously seen material. The interface provides practical blinding. The answer key has no HTTP endpoint.

## Diagnostic rules

- **D1 · Source-interest failure** applies when the news interest rating is 1–2. Inspect discovery and topic selection.
- **D2 · Idea-selection weakness** applies when the news interest rating is 4–5 and Q receives the decisive preference. Compare the archived Ideas and the downstream chains before attributing the difference.
- **D3 · Publication failure** applies when the news interest rating is 4–5, both Articles score 1–2 and both click intentions are No. Inspect downstream editorial quality.
- **D4 · Successful publication** applies when an Article scores 4–5 and its click intention is Yes. Inspect what generated interest.
- **D5 · Evaluation mismatch** applies when the founder’s news interest and mean valid model newsworthiness scores differ by at least two points, Article interest and model discovery differ by at least two points, click intention and model curiosity are directionally opposed (Yes versus 1–2 or No versus 4–5), or both paired model reviewers choose the opposite Idea condition. These measurements have different meanings. Their directional differences identify cases to review.
- **D6 · Uncertain** applies when none of the other rules has enough evidence. A topic can carry multiple observations.

Historical model judgments use only the selected source and exact selected draw. The report preserves both qualitative explanations for contextual review. Treat numerical distances as descriptive review flags. Preference can reflect Idea selection, downstream choices, familiarity, writing style or other differences. Single-evaluator results support editorial calibration and qualitative follow-up.
