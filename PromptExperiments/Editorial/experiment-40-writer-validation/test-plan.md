# Test plan

Freeze the two prompt sets and the six Experiment 38 candidate Narratives, repetitions 1 and 2 for each of the three topics. Generate one fresh baseline and one fresh candidate per input using GPT-6 Luna, independent requests and alternating order. No upstream calls. Primary participant comparison uses repetition 1, with randomized neutral identifiers fixed before generation. Repetition 2 is reserved for consistency review.

Production uses its exact system and rendered Article user prompt. Candidate uses the exact Experiment 39 Writer system prompt and a minimal Narrative wrapper. Both use the same Chat Completions endpoint, default sampling settings and a strict JSON content container. Production's MAF structured response is approximated by a shared schema; no MAF runtime is invoked. The Writer's request for Markdown applies to the content field. No additional source material is sent to either condition. Historical sources are used only for evaluation.

Review factual grounding separately from editorial quality. Ask one Dutch question at a time, retaining original articles and actual responses. No automatic promotion.
