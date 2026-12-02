## A shared .NET flow for document extraction enters preview

DocumentExtractionClient and its starter providers are in preview, offering .NET developers a common way to extract document contents through different providers.

The flow is straightforward: load a document, select a provider, and extract its contents into a common output structure. For developers building document ingestion, that means they can try one provider and then another through the same API, without changing the basic flow.

The common interface doesn’t mean providers have identical capabilities or return the same contents. Try the same document with different providers and compare what each returns.

[Source announcement](https://devblogs.microsoft.com/dotnet/document-extraction-dotnet-preview/)
