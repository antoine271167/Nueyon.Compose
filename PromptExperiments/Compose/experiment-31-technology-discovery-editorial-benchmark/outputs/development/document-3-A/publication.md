# A Shared .NET API for Document Extraction

DocumentExtractionClient is a preview interface for extracting document contents through different providers. The client and its starter providers are all in preview.

The flow is consistent across providers: load a document, select a provider, and extract the contents into a common output structure. .NET developers can use the same API with one provider and then another to compare what each returns.

The common flow and output structure do not mean the providers have identical capabilities or produce identical results.

[Source announcement](https://devblogs.microsoft.com/dotnet/document-extraction-dotnet-preview/)
