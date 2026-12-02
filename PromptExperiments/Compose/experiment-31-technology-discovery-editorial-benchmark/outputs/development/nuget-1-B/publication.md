NuGet.org’s private staging step gives package publishers a place to validate a package before making it public. A successful build shows that a pipeline finished; it does not, by itself, mean the package should be published.

Staged packages can undergo malware scanning, signature checks, and repository signing while remaining unavailable to consumers: they do not appear on package pages or in search results, and cannot be restored. That differs from an unlisted package, which can still be restored by its exact version.

When an authorized user with two-factor authentication is ready, they can promote an individual package or a group. Promotion sends packages into NuGet.org’s distribution pipeline, though a group’s packages may become restorable at different times rather than all at once.

For a release flow, staging is a distinct checkpoint between validation and public availability. Explore it when you want to keep those steps separate.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
