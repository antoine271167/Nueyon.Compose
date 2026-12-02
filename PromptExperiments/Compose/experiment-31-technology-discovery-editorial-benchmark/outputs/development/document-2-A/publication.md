# A Shared .NET API for Preview Document Extraction

DocumentExtractionClient is a preview interface for extracting document contents in .NET. Its starter providers are also in preview.

The flow is the same across providers: load a document, select a provider, and extract its contents into a common structure. The announcement’s C# samples show how to use that flow with different providers.

Developers can use the same API with one provider and then another to compare the contents each returns. The shared flow and output structure do not mean providers have identical capabilities or produce identical results.

[Source announcement](https://devblogs.microsoft.com/dotnet/document-extraction-dotnet-preview/)
