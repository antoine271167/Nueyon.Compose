# NuGet.org Staging Separates Validation from Publication

A successful build shows that a pipeline has finished; it does not, by itself, indicate an intention to publish. NuGet.org staging provides a private step between preparing a package and making it publicly available.

During staging, NuGet.org validates packages through malware scanning, signature checks, and repository signing. Staged packages remain unavailable to consumers: they do not appear on package pages or in search results, and they cannot be restored. This differs from an unlisted package, which can still be restored by its exact version.

An authorized user with two-factor authentication can promote an individual package or a group. Promotion sends packages through NuGet.org’s distribution pipeline and makes them publicly available. For a group, packages may become restorable at different times; promotion does not make the entire group available as one atomic release.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
