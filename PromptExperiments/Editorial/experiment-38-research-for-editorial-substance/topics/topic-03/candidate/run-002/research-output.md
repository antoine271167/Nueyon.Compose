### Facts
1. File-based apps are available with the .NET 10 SDK and later; Microsoft identifies scripts, small tools and small applications as suitable uses. A traditional `.csproj` need not be created manually. [S1, Introduction: https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps; S2, Introduction and requirements: https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs]
2. The SDK generates the necessary project configuration and compiles the source into an ordinary C# application. The documented process involves the source file, .NET CLI/SDK, generated configuration, compiler and executable result; “script” describes lightweight use, not a newly introduced C# interpreter. [S1, Introduction and “Build applications”; S2, “Create a file-based app”]
3. The current CLI reference explicitly supports `dotnet run --file file.cs`. It also documents `dotnet run file.cs` and `dotnet file.cs`; without `--file`, a project in the working directory may instead be run with the filename passed as an argument. `--file` explicitly selects the source file. [S1, “Run applications”]
4. A documented practical example is a small JSON formatter: the supplied C# code reads a local file named by `args[0]`, formats it using `System.Text.Json`, and writes the result to standard output. An invocation can pass the input after `--`, for example `dotnet run --file pretty.cs -- fixture.json`. This is an illustrative example, not a fully error-handled tool. [S1, “Pass arguments”; S3, saved source, fixture and output]
5. In the local experiment, the initial `pretty.cs` run stopped because writing to a local `ilcompiler` package cache was denied. A separately saved `pretty-no-aot.cs` variant using `#:property PublishAot=false` subsequently ran successfully and printed the synthetic fixture indented. The source bundle characterizes this as one session check, not general feature validation; no external package was installed and no performance was measured. [S3: local experiment files and logs]

### Interpretations
- “Less project work” is a meaning-preserving description of not having to create a traditional `.csproj` yourself; it does not mean that the SDK skips project configuration or compilation (Facts 1–2).

### Unknowns
- The source provides no performance comparison with a conventional project, so it does not establish that file-based apps run faster or slower (Facts 2, 5).
- The single local successful run does not establish behavior across SDK versions, environments, or applications; the initial cache-write failure was specific to that attempt and does not establish that the feature is generally unusable (Fact 5).
- The source establishes compilation to an ordinary application, but does not provide a broader runtime or implementation comparison with conventional C# projects (Fact 2).

### Development sequence
- In the recorded local check, the initial `pretty.cs` run failed at the local package-cache write; a separately saved variant with `PublishAot=false` then succeeded on the synthetic fixture (Fact 5). This is the sequence of that experiment, not a general feature lifecycle.

### Editorial relevance
- Core claim and execution model: Facts 1–2; interpretation: 1.
- Practical invocation and example: Facts 3–4.
- Limits and contrary experimental evidence: Fact 5; Unknowns 1–3.