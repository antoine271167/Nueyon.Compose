# NuGet.org Staging Separates Validation from Publication

A successful build confirms that a pipeline has finished; it does not, by itself, indicate an intention to publish. NuGet.org’s private staging step provides a separate stage before packages become publicly available.

Staged packages can be validated—including through malware scanning, signature checks, and repository signing—while remaining unavailable to consumers. They do not appear on package pages or in search results, and they cannot be restored. This differs from an unlisted package, which can still be restored by its exact version.

After validation, an authorized user with two-factor authentication can promote an individual package or a group of packages. Promotion sends them through NuGet.org’s distribution pipeline, making them publicly available. For a group, packages may become restorable at different times; the promotion does not make the entire group available as one atomic release.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
