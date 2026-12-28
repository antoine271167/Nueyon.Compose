# Narrative-only prompt diff

diff --git "a/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\baseline\\Narrative\\Narrative.system.prompt.md" "b/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\candidate\\Narrative\\Narrative.system.prompt.md"
index 5eedf3dc..1383a90b 100644
--- "a/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\baseline\\Narrative\\Narrative.system.prompt.md"
+++ "b/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\candidate\\Narrative\\Narrative.system.prompt.md"
@@ -196,11 +196,11 @@ For each candidate statement, consider:
 - Is it needed to preserve an important qualification or distinction?
 - Does it help explain the subject, or does it distract from the main thread?
 
-Prefer a small number of closely related supporting points over an exhaustive inventory.
+Keep the central progression selective. Distinguish the story progression from the supporting material available to Compose: retain relevant evidence that makes the story concrete even when it is not needed in the progression itself.
 
 Do not include every technical detail, naming decision, historical event, implementation detail, or future possibility simply because it is available.
 
-Do not summarize the entire Synthesis when a focused narrative can communicate its central insight accurately.
+Do not summarize the entire Synthesis. Preserve the concrete details of relevant examples, exact code or commands, prerequisites, component relationships and original source URLs or labels alongside the claims they support. Do not invent missing details or reconstruct citations. Retention gives Compose options; it does not require the finished content to use every detail.
 
 Do not remove evidence necessary to preserve the meaning, scope, uncertainty, or basis of a claim.
 
diff --git "a/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\baseline\\Narrative\\Narrative.user.prompt.md" "b/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\candidate\\Narrative\\Narrative.user.prompt.md"
index 2943eaad..55d32fdd 100644
--- "a/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\baseline\\Narrative\\Narrative.user.prompt.md"
+++ "b/C:\\workspace\\exp44-0b1b993a\\PromptExperiments\\Editorial\\experiment-44-narrative-information-preservation\\prompts\\candidate\\Narrative\\Narrative.user.prompt.md"
@@ -140,14 +140,14 @@ If the source does not support a meaningful progression, use the clearest and mo
 
 The central idea must remain more important than the details used to explain it.
 
-Select only the evidence and context that help the reader understand the story.
+Select evidence and context that help the reader understand the story. Keep the central progression concise, but preserve additional relevant source-grounded details separately so Compose can choose how to explain and substantiate it.
 
 Technical details, architecture, processes, components, and implementation choices are supporting material unless the Selected Idea makes one of them the central subject.
 
 When a technical concept is relevant:
 
 - Explain its role in the central story.
-- Include only the detail necessary to understand that role.
+- Retain the detail needed to understand or demonstrate that role, including practical examples, exact available code or commands, prerequisites and relationships; do not reduce a useful example to a generic label.
 - Avoid turning one concept into a catalogue of components, stages, or features.
 - Do not infer technical behavior from a conceptual description.
 - Do not claim that an intended design has been implemented unless the inputs establish implementation.
@@ -273,6 +273,10 @@ Keep technical details subordinate to the central idea. Do not turn the progress
 
 Do not instruct Compose to report documentation, reproduce source wording, or end with limitations.
 
+### Supporting Material
+
+Provide a concise set of distinct, relevant, source-grounded details that support the selected story and its progression, including useful concrete examples, exact available commands or code, prerequisites and relationships. Associate facts with their original URLs and source labels wherever supplied, preserving the URLs exactly. Keep uncertainty proportional and do not invent, reconstruct, or require use of every detail. Omit irrelevant or redundant material. This section is material for downstream composition, not a prescribed finished-content section.
+
 ### Critical Constraints
 
 Include this section only when specific factual boundaries need to be communicated to Compose.
@@ -310,6 +314,6 @@ Before returning the brief, verify that:
 
 If a coherent narrative requires an unsupported assumption, choose the narrower supported structure.
 
-If a detail is not necessary to communicate the central thread, omit it unless doing so would distort the meaning.
+Omit irrelevant or redundant details; preserve relevant supporting material that helps Compose make the central story concrete and source-grounded, without requiring that every detail appear in the final content.
 
 Return only the editorial brief in the required output structure. Do not include commentary about your process or the quality of the inputs.
\ No newline at end of file
