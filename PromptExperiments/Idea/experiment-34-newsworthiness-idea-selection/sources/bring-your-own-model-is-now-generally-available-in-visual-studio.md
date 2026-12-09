# Bring Your Own Model is now generally available in Visual Studio

Official source: https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/
Publication date (official RSS UTC): 2026-11-11

Whether your team hosts its own AI models, you have an API key from a model provider, or you want to experiment with a model running on your machine, Bring Your Own Model (BYOM) lets you use those models without leaving Visual Studio.
BYOM is now generally available in Visual Studio 18.12. Since the August Preview, your feedback has shaped improvements for team deployments, enterprise networks, and personal projects. This release brings multiple configurations for the same provider, a dedicated custom-endpoint experience that includes local models, more control over API compatibility, and improved proxy support.
No GitHub sign-in is required. If you can’t access GitHub, you can still use your chosen models in Visual Studio—including local or internally hosted models in air-gapped environments—provided the model endpoint is reachable and its authentication requirements are met.
More than one connection to the same provider
Your work doesn’t always fit into a single provider configuration. You might use one account for personal projects and another for work, connect to separate Microsoft Foundry resources, or keep an experimental deployment alongside your team’s approved endpoint.
You can now keep multiple configurations for the same provider and give them meaningful names, such as “Work” and “Personal.” Each keeps its own connection details and models, so you can choose the right setup without removing and re-adding a provider.
https://devblogs.microsoft.com/visualstudio/wp-content/uploads/sites/4/2026/11/Two-Endpoints-Cropped.mp4 [https://devblogs.microsoft.com/visualstudio/wp-content/uploads/sites/4/2026/11/Two-Endpoints-Cropped.mp4]
A clearer path to custom endpoints
Many developers don’t connect directly to a model vendor’s public endpoint. You might use a self-hosted inference server, an AI gateway, or an endpoint provided by your organization.
The new Custom Endpoint provider gives OpenAI-compatible services, including OpenRouter, their own place in provider configuration. Enter your endpoint URL and an API key if required. Where the endpoint provides a compatible model listing, Visual Studio can surface the models it returns.
You can also connect to local models served by LM Studio. Start the local server, then add its OpenAI-compatible URL using Custom Endpoint to use your model in Visual Studio’s Agent Mode.
[https://devblogs.microsoft.com/visualstudio/wp-content/uploads/sites/4/2026/11/CustomEndpoint.webp]
Match the API to your model
When adding a custom model, you can now select the API format supported by your provider: OpenAI-compatible Completions or Responses, or Anthropic-compatible Messages. You can also view and change the configured format in Manage models
[https://devblogs.microsoft.com/visualstudio/wp-content/uploads/sites/4/2026/11/ModelAPI2.webp]
You can also configure context size, maximum output, tool calling, and vision support to match your model and deployment.
Better suited to enterprise environments
For organizations, model choice needs to work with existing network settings and policies.
We’ve improved proxy support so provider connections and Agent Mode both use Visual Studio’s resolved proxy configuration.
Administrators can enable or disable BYOM through organizational policy.
Getting Started
Try BYOM in Visual Studio:
Install Visual Studio 18.12 GA [https://visualstudio.microsoft.com/downloads/].
Open Chat and use the model picker to choose Manage models.
Choose Add model provider, then select Microsoft Foundry, OpenAI, Anthropic, Ollama, or Custom Endpoint.
Configure the connection, give it a meaningful name, and add the models you want to use.
Select your model and start working in Agent Mode.
Note: If you don’t see Add model provider, your organization’s administrator may have disabled bring-your-own-model access.
Keep shaping what comes next
We’re continuing to learn from the models, deployments, and environments you use. Tell us what’s working, where setup still gets in your way, and what would make BYOM more useful through the Developer Community forum [https://developercommunity.visualstudio.com/VisualStudio/suggest] or our short survey [https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=v4j5cvGGr0GRqy180BHbR6HGZ4YEG-1KiYz3SRDCTFBUM1YyQUE4UUZNMjFONUNGWEYxUVM4M0U2TC4u].
Your feedback is helping shape what comes next. Happy coding!
The post Bring Your Own Model is now generally available in Visual Studio [https://devblogs.microsoft.com/visualstudio/bring-your-own-model-is-now-generally-available-in-visual-studio/] appeared first on Visual Studio Blog [https://devblogs.microsoft.com/visualstudio].
