NuGet.org’s private staging step separates a successful build from the decision to publish. A build confirms that a pipeline finished; it does not, by itself, express an intention to release a package. In staging, NuGet.org validates packages—including through malware scanning, signature checks, and repository signing—while keeping them out of package pages, search results, and restore operations.

Staging is different from unlisting: an unlisted package can still be restored by exact version, while a staged package is unavailable to consumers. An authorized user with two-factor authentication can promote a staged package individually or as part of a group.

Promotion makes packages publicly available through NuGet.org’s distribution pipeline. For group promotions, packages may become restorable at different times; the release is not atomic. Developers shaping a release pipeline can explore staging as a private validation step between build completion and public availability.

[Source announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)
