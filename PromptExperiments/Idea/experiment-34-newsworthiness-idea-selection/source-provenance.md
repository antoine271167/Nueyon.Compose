# Source provenance

The inventory covers 30 official Microsoft technology posts from seven feeds, including releases, previews, demonstrations, guidance and administrative controls. Collection verified HTTP 200 on all canonical URLs. The inventory stores the publisher's RSS publication date and SHA-256 of each normalized snapshot. RSS content was converted to plain text using line breaks and link targets. Images, HTML layout and video content were omitted. Inputs longer than 16,000 characters were shortened on a line boundary. Both model assessments and production agents use that same deterministic excerpt.

Availability context is recorded independently per reviewer for each post. Where the source establishes an announcement state but provides no independent date, the release date remains unspecified. Guidance, recap and training dates do not become release dates. The Agent Framework skills case is a historical anchor excluded from the downstream split.

The initial history search ran inside the experiment directory with a repository-relative pathspec. A root-level audit corrected the missed prior matches after the downstream split was frozen. NuGet staged publishing had been used for development in Experiments 31–33. The split and runs are preserved, and the analysis reports new-source sensitivity separately. See [the corrected history register](history-audit.json).

Source quotes are audited individually for exact inclusion after stripping outer quotation marks and folding whitespace. Invalid candidate quotes remain visible as raw review text and are not source evidence. Each counted source assessment has at least one independently matched quote. Class disagreements remain NU.

## Date disputes

- The .NET 11 post ties its release to its November 10 publication with a same-day release statement and download link. This establishes the date as reported by Microsoft, without an independent availability timestamp.
- The SQL fuzzy-string-matching post ties its GA announcement to November 17 with a same-day statement. SQL Server 2025 requires CU11 or later. The source does not establish that the specific CU shipped that day.
- The Agent Framework repository update distinguishes affected Python package uploads on November 17, the November 25 post publication and repository restoration on November 30. The package upload date is an incident date. The editorial classification remains NU because the reviewers disagree on suitability.
