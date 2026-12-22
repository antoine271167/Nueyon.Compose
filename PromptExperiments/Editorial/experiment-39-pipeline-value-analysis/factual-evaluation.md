# Factual evaluation

## A-direct / attempt-01
Reviewed the unedited original against the full E36 topic-03 frozen source bundle, SHA256 ED4DAEA0CD4850C90A7F77409A2F0338665CEF2F3BC5EA97CB96DB5431C000F6. No newer source content or approved-reference additions used as evidence. This is a manual assistant review, not an automated judge or independent execution test.

| Original claim or passage | Frozen support | Assessment |
|---|---|---|
| .NET 10 SDK and later; execute a C# file without manually creating a project | F01 | Supported prerequisite and capability |
| SDK generates project configuration and compiles an ordinary application; no interpreter | F02 | Supported; no unsupported performance implication |
| JSON code and explicit invocation; args[0], standard output, alternative command ambiguity | F03-F05 | Supported; example is hypothetical, not attributed to Antoine |
| Package directive, explicit Serilog version and ordinary restore; source/network condition | F06 | Supported; version not presented as latest recommendation |
| Project/property directives and conversion preserving original file | F07-F08 | Supported; no claim that all current directives exist in every .NET 10 SDK |
| Environmental files and separate directory recommendation | F09 | Supported facts. 'Daarom' compresses their relationship; the bundle lists them together without independently establishing this as the sole reason for the recommendation. Minor explanatory inference, not a material capability error. |
| Local synthetic JSON check after compiler-cache write failure with PublishAot=false | F11 | Supported historical check; not the author's personal experience; no universal workaround claimed |
| Small tools, author appraisal and invitation to try | F01, F05, F08 | Reasonable source-grounded editorial interpretation, not a measured productivity claim |
| Two Microsoft source links | S1-S2 | Exact original URLs; no invented external references |

No material unsupported capability, invented actor/test/outcome, measured benefit or changed certainty identified. 'Een .csproj ontbreekt' is read in context as absence of a manually managed project; the preceding paragraph correctly explains SDK generation. Some phrasing is imprecise and several qualifications may be editorially unnecessary. Those concerns remain visible in the original rather than being silently corrected.

Conclusion: factual gate passed for participant review; this is not publication approval. No new code execution performed or performance benchmark claimed. B-D pending; E historical benchmark not yet fully evaluated in E39.

## B-D and historical E
B: F01-F06 and F11 support the capability, example and specific local cache failure/success; the anecdotal metaphor is editorial. Example caveat is redundant. No unsupported measured benefit identified.
C: F01-F02 support compilation and script terminology. No material factual defect identified; performance caution adds little. It omits practical example and links.
D: F01-F02 support the mechanism and schematic. No material factual defect identified. Repetition and vague usefulness replace the concrete example. The diagram contains control characters in the original; retained unchanged. No source links.
E: historical production output restates F01-F02 accurately. It is very short, with no practical example or links. No publication recommendation for C, D or E follows from factual correctness alone.
