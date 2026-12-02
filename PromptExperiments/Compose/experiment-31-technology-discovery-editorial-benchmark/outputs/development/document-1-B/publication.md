## A shared .NET flow for document extraction enters preview

DocumentExtractionClient and its starter providers are in preview, offering .NET developers a common way to extract document contents through different providers.

The flow is straightforward: load a document, select a provider, and extract its contents into a shared output structure. The same basic API can be used with one provider and then another, making it possible to compare what each returns without changing the overall flow. The providers may still differ in both capabilities and results.

For developers building document ingestion, the C# samples offer a concrete place to explore the preview and try the shared extraction flow with different providers.

[Source announcement](https://devblogs.microsoft.com/dotnet/document-extraction-dotnet-preview/)
