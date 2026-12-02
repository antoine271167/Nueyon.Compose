## NuGet.org Staging Separates Validation from Publication

A successful build confirms that a pipeline has finished; by itself, it does not express an intention to publish. NuGet.org staging provides a private step between preparing a package and making it publicly available.

NuGet.org validates staged packages, including through malware scanning, signature checks, and repository signing. While staged, a package is unavailable to consumers: it does not appear on package pages or in search results, and it cannot be restored. This differs from an unlisted package, which can still be restored by its exact version.

After validation, an authorized user with two-factor authentication can promote an individual package or a group of packages. Promotion makes them publicly available through NuGet.org’s distribution pipeline. For a group, packages may become restorable at different times, so the promotion is not an atomic release.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
