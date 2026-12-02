NuGet.org’s private staging step separates package validation from public availability. A successful build confirms that a pipeline finished; it does not, by itself, signal an intention to publish. With staging, a package can be validated before an authorized maintainer explicitly promotes it.

Staged packages go through checks that include malware scanning, signature checks, and repository signing. Until promotion, they do not appear on package pages or in search results, and consumers cannot restore them. That differs from an unlisted package, which can still be restored by its exact version.

An authorized user with two-factor authentication can promote an individual package or a group. Group promotion is not atomic: packages may become publicly restorable at different times as they move through NuGet.org’s distribution pipeline. Staging therefore provides a private validation step before promotion—not a guarantee that a group release becomes available all at once.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
