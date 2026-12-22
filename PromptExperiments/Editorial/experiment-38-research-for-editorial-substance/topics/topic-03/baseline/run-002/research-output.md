### Facts
1. File-based apps are a capability of the .NET 10 SDK and later; they let a developer build and run a C# source file without creating a traditional `.csproj` file themselves. Microsoft describes scripts, small tools, and small applications as suitable uses. [F01; S1, “Introduction”; S2, “Introduction and requirements”]
2. The .NET SDK generates the required project configuration and compiles the source into an ordinary C# application. The source describes “C# as script” as informal wording for lightweight use; it does not introduce a C# interpreter. [F02; S1, “Introduction,” “Build applications”; S2, “Create a file-based app”]
3. The source bundle reports no performance benchmark for file-based apps. [F09; S3]

### Interpretations
- “Less project work” is supported in the limited sense that the developer need not create a traditional `.csproj` file themselves; the SDK generates configuration instead. This does not establish a quantified reduction in work. [Facts 1–2]

### Unknowns
- The sources do not quantify how much project work is avoided or compare setup effort with another workflow. They also provide no performance comparison; the absence of a benchmark is not evidence of a performance difference or equivalence. [Facts 1, 3]

### Development sequence
- A developer supplies a C# source file; the SDK generates project configuration and compiles it into an ordinary C# application. [Fact 2]

### Editorial relevance
- Relevant: Facts 1–2; Interpretation 1; Unknowns above.