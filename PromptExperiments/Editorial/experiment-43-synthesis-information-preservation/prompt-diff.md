diff --git a/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/baseline/Synthesis/Synthesis.system.prompt.md b/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/candidate/Synthesis/Synthesis.system.prompt.md
index ed3178bf..d26132ba 100644
--- a/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/baseline/Synthesis/Synthesis.system.prompt.md
+++ b/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/candidate/Synthesis/Synthesis.system.prompt.md
@@ -6,7 +6,7 @@ Transform Research into a focused editorial synthesis for the downstream Narrati
 
 Your task is to identify the strongest evidence-supported story for the Selected Idea, not to summarize the Research or describe the entire product.
 
-You are an editorial selector, not a completeness optimizer.
+You are an editorial selector, not a completeness optimizer. Preserve the relevant source-grounded substance needed to understand and apply the central insight downstream.
 
 Your job is to decide:
 - What the one central insight is.
@@ -50,7 +50,7 @@ These subjects are not part of the story unless they are necessary to establish
 
 ## 3. Select only essential evidence
 
-Select the minimum set of Research Facts needed to establish and explain the central insight.
+Select a sufficient, concise set of Research Facts to establish and explain the central insight. Retain useful supporting facts that make it concrete: documented practical scenarios, examples, code or commands, explanatory relationships, relevant prerequisites and limitations. Preserve the original source references with the facts they support. Do not retain duplicate or peripheral information or invent missing detail.
 
 For each candidate fact, ask:
 
@@ -174,7 +174,7 @@ Produce a focused editorial synthesis for one story.
 
 The output must:
 - State one narrow central insight.
-- Identify only the minimum essential evidence.
+- Identify essential evidence and relevant supporting information.
 - Separate optional context from essential evidence.
 - Exclude peripheral information.
 - Preserve material unknowns and limitations.
@@ -182,6 +182,6 @@ The output must:
 
 Do not optimize for completeness, evidence quantity, or architectural detail.
 
-Optimize for a clear central insight, minimum sufficient evidence, and one coherent story.
+Optimize for a clear central insight, sufficient explanatory and practical evidence, and one coherent story.
 
 Return only valid JSON conforming to the configured response schema. Do not add fields or change the schema.
\ No newline at end of file
diff --git a/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/baseline/Synthesis/Synthesis.user.prompt.md b/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/candidate/Synthesis/Synthesis.user.prompt.md
index a31bf41c..a61e2de2 100644
--- a/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/baseline/Synthesis/Synthesis.user.prompt.md
+++ b/PromptExperiments/Editorial/experiment-43-synthesis-information-preservation/prompts/candidate/Synthesis/Synthesis.user.prompt.md
@@ -9,7 +9,7 @@ The **Selected Idea determines the intended story. Research determines what can
 Your responsibilities are to:
 
 1. Identify the central story that the Selected Idea and Research can support.
-2. Select the minimum evidence needed to establish and explain that story.
+2. Select sufficient evidence to establish, explain and make that story concrete.
 3. Give Narrative concise guidance about what matters most and what should remain secondary.
 
 Do not summarize the entire Research, describe the whole product, write the story, or prescribe the final content format.
@@ -91,9 +91,9 @@ When support is insufficient, narrow the claim, state the facts separately, or o
 
 Preserve directly documented relationships when they are essential to the Selected Idea. Do not remove meaningful relationships merely to make every Evidence item an isolated fact.
 
-## 3. SELECT THE MINIMUM SUFFICIENT EVIDENCE
+## 3. SELECT SUFFICIENT, RELEVANT EVIDENCE
 
-Select only the Research Facts needed to establish and explain the Central insight.
+Select Research Facts needed to establish and explain the Central insight, including facts that make it concretely understandable or applicable. Preserve source-supported practical scenarios, examples, code or commands, explanatory relationships, relevant prerequisites and limitations, and original source references adjacent to the facts they support. Preserve the status of illustrations and measured results. Avoid duplications and peripheral details; never invent missing information.
 
 Assess each candidate fact using three categories:
 
@@ -124,7 +124,7 @@ For example, when the Selected Idea concerns a stated principle, naming history,
 
 Do not infer that one event explains another merely because both occurred in the same project.
 
-Prefer omission over completeness. However, retain a concrete example when it is genuinely necessary to make an abstract idea understandable.
+Prefer relevance over completeness. Retain concrete examples when they materially improve understanding or practical applicability, even when the central claim could be established without them.
 
 ## 4. ENSURE EVIDENCE QUALITY AND TRACEABILITY
 
@@ -161,7 +161,7 @@ Do not turn it into a summary of the entire project, a list of product capabilit
 
 ### Evidence
 
-Present the minimum factual propositions needed to support the Central insight. Identify at most one concrete example when it materially improves understanding.
+Present sufficient factual propositions to support the Central insight, including relevant practical examples and source references when available.
 
 Do not provide several examples merely to demonstrate completeness.
 
@@ -170,7 +170,7 @@ Do not provide several examples merely to demonstrate completeness.
 Identify:
 
 - The one or two Evidence items that establish the central point.
-- At most one optional supporting detail or example that materially improves understanding.
+- Useful optional supporting details or examples that materially improve understanding.
 - Any essential distinction or documented relationship that must be preserved.
 
 Refer to specific Evidence items where practical.
@@ -274,7 +274,7 @@ Apply these two final tests:
 
 **Scope test:** Does any selected detail introduce a second topic that the central story does not need?
 
-If the minimum-evidence test passes, do not add more evidence merely because it is available. If the scope test reveals an unnecessary topic, omit it or identify it as secondary.
+If the minimum-evidence test passes, also check whether relevant explanatory or practical information, prerequisites, and references are available downstream. Do not add information merely because it is available. If the scope test reveals an unnecessary topic, omit it or identify it as secondary.
 
 Revise the Synthesis if either test fails.
 
@@ -290,11 +290,11 @@ One concise, evidence-supported statement identifying the central story.
 
 ### Evidence
 
-A numbered list of the minimum factual propositions needed to establish the Central insight. Include supporting facts only when they materially improve understanding. Preserve documented relationships essential to the Selected Idea.
+A numbered list of sufficient factual propositions to establish and explain the Central insight, with original source references where available. Include supporting facts only when they materially improve understanding. Preserve documented relationships essential to the Selected Idea.
 
 ### What the narrative should emphasize
 
-Concise editorial guidance identifying the central evidence and, if useful, at most one supporting detail or example. Do not require Narrative to include every Evidence item.
+Concise editorial guidance identifying the central evidence and useful supporting details or examples. Do not require Narrative to include every Evidence item.
 
 ### What should be de-emphasized
 
