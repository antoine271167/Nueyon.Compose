# .NET and .NET Framework December 2026 servicing updates

Official source: https://devblogs.microsoft.com/dotnet/dotnet-and-dotnet-framework-december-2026-servicing-updates/
Publication date (official RSS UTC): 2026-12-08

The December 8, 2026 servicing updates for .NET 10 and .NET 11 include security and non-security fixes. This post brings together the security advisories, release notes, and download links for this month’s updates, along with resources for .NET Framework servicing.
Note: .NET 8 and .NET 9 reached end of support on November 10, 2026, and no longer receive security and other servicing updates. We recommend upgrading to .NET 10 or .NET 11 immediately to continue receiving security and other updates.
Security improvements
The following table covers vulnerabilities affecting .NET 10 and .NET 11, including associated tooling. Follow each advisory for the full list of affected products and remediation guidance.
CVE
Vulnerability or component
Affected versions covered in this post
CVE-2026-133284 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133284]
.NET Security Feature Bypass Vulnerability
10, 11
CVE-2026-133298 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133298]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-133302 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133302]
ASP.NET Core Denial of Service Vulnerability
11
CVE-2026-133290 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133290]
ASP.NET Core Elevation of Privilege Vulnerability
10, 11
CVE-2026-136580 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136580]
ASP.NET Core Denial of Service Vulnerability
11
CVE-2026-133291 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133291]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-136581 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136581]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-136568 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136568]
ASP.NET Core Denial of Service Vulnerability
10
CVE-2026-133295 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133295]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-136567 [https://github.com/dotnet/announcements/issues/548]
NuGet Client Remote Code Execution Vulnerability
10 (SDK only)
CVE-2026-133296 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133296]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-133301 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133301]
.NET Security Feature Bypass Vulnerability
10, 11
CVE-2026-133288 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133288]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-133292 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133292]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-133299 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133299]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-136572 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136572]
ASP.NET Core Denial of Service Vulnerability
11
CVE-2026-133285 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133285]
.NET Denial of Service Vulnerability
10, 11
CVE-2026-128145 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128145]
.NET Denial of Service Vulnerability
10, 11
CVE-2026-133297 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133297]
ASP.NET Core Information Disclosure Vulnerability
10, 11
CVE-2026-133286 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133286]
.NET Denial of Service Vulnerability
10, 11
CVE-2026-133287 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133287]
.NET Information Disclosure Vulnerability
10, 11
CVE-2026-136570 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136570]
.NET Denial of Service Vulnerability
10, 11
CVE-2026-133289 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133289]
ASP.NET Core Denial of Service Vulnerability
10, 11
CVE-2026-133293 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133293]
.NET Remote Code Execution Vulnerability
10, 11
CVE-2026-135352 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135352]
Microsoft QUIC Remote Code Execution Vulnerability
10, 11
CVE-2026-139922 [https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922]
Microsoft QUIC Remote Code Execution Vulnerability
10, 11
CVE-2026-133295, CVE-2026-133286, and CVE-2026-133287 affect packages that are not part of the shared framework: Microsoft.AspNetCore.Grpc.JsonTranscoding, System.Security.Cryptography.Cose, and System.Net.Http.WinHttpHandler. Update these packages to 10.0.16 or 11.0.1, then rebuild and redeploy affected applications.
For version-specific CVE lists, see .NET 11 [https://github.com/dotnet/core/blob/main/release-notes/11.0/cve.md] and .NET 10 [https://github.com/dotnet/core/blob/main/release-notes/10.0/cve.md].
Downloads and release notes
.NET 11.0
.NET 10.0
Release notes
11.0.1 [https://github.com/dotnet/core/blob/main/release-notes/11.0/11.0.1/11.0.1.md]
10.0.16 [https://github.com/dotnet/core/blob/main/release-notes/10.0/10.0.16/10.0.16.md]
Installers and binaries
11.0.1 [https://dotnet.microsoft.com/download/dotnet/11.0]
10.0.16 [https://dotnet.microsoft.com/download/dotnet/10.0]
Container images
Images [https://mcr.microsoft.com/catalog?search=dotnet/]
Images [https://mcr.microsoft.com/catalog?search=dotnet/]
Linux packages
11.0 [https://github.com/dotnet/core/blob/main/release-notes/11.0/install-linux.md]
10.0 [https://github.com/dotnet/core/blob/main/release-notes/10.0/install-linux.md]
Known issues
11.0 [https://github.com/dotnet/core/blob/main/release-notes/11.0/known-issues.md]
10.0 [https://github.com/dotnet/core/blob/main/release-notes/10.0/known-issues.md]
Release changelogs
Entity Framework Core: 11.0.1 [https://github.com/dotnet/efcore/issues?q=milestone%3A11.0.1%20is%3Aclosed%20label%3Aservicing-approved]
Runtime: 10.0.16 [https://github.com/dotnet/runtime/issues?q=milestone%3A10.0.16%20is%3Aclosed%20label%3Aservicing-approved] | 11.0.1 [https://github.com/dotnet/runtime/issues?q=milestone%3A11.0.1%20is%3Aclosed%20label%3Aservicing-approved]
.NET Framework December 2026 updates
For .NET Framework servicing information and update details, see the .NET Framework release notes [https://learn.microsoft.com/dotnet/framework/release-notes/release-notes].
Update to the latest servicing release
Use the download links above to update your .NET SDK and runtimes. Review the release notes and security advisories for guidance relevant to your applications.
The post .NET and .NET Framework December 2026 servicing updates [https://devblogs.microsoft.com/dotnet/dotnet-and-dotnet-framework-december-2026-servicing-updates/] appeared first on .NET Blog [https://devblogs.microsoft.com/dotnet].
