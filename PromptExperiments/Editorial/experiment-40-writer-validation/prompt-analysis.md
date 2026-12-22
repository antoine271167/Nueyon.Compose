# Prompt analysis

The baseline system and Article user prompts are exact copies from the production source. The candidate is the unchanged Experiment 39 writer-prompt.md. The baseline gives format-independent responsibilities and a restrictive Article semantic firewall. The candidate specifies a Dutch technology-discovery audience, a personal voice, practical explanation and a two-to-three-minute reading goal, with explicit factual boundaries. The different audience and language instructions are part of the treatment.

The candidate receives the same Narrative text with a minimal wrapper. Both conditions use a common JSON content response schema to approximate the production ComposeResult contract. The production implementation uses MAF and ChatResponseFormat.ForJsonSchema<ComposeResult>; this experiment calls Chat Completions directly. No claim of exact runtime equivalence is made. See prompts/prompt-diff.md.
