# Nuëyon.Compose CLI input capture

Nuëyon.Compose provides a command-line host for a five-agent workflow: Idea, Research, Synthesis, Narrative and Compose. The CLI also supports running these agents individually with JSON input and output files.

The run workflow command accepts an optional --capture-inputs directory. When enabled, it creates a unique run directory and writes the input passed to each agent at its boundary. Capture is disabled by default. These captured inputs can be supplied to the individual agent commands for replay. Input and captured files can contain source material and generated content.

The describe --format json command reports commands, accepted options, agent input and result schemas, exit codes, prompt defaults and credential requirements. Discovery commands do not load model configuration or invoke model services. Runtime commands use configured model services.

This source describes CLI behavior from the repository CLI-README.md. It makes no measured claim about productivity, reliability or editorial quality. This is an administrative pipeline smoke check, not an Experiment 36 article variant.
