# A shared preview API for .NET document extraction

DocumentExtractionClient and its starter providers are in preview, offering .NET developers a shared interface for extracting document contents. The basic flow is to load a document, select a provider, and extract its contents into a common structure.

That shared flow makes it possible to try one provider and then another against the same document, comparing what each returns without changing the basic API. The common structure does not mean providers have identical capabilities or produce identical results.

The announcement’s C# samples are a starting point for exploring the preview API and trying different providers.

[Source announcement](https://devblogs.microsoft.com/dotnet/document-extraction-dotnet-preview/)
