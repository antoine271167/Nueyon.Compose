### Facts
1. File-based apps are available with the .NET 10 SDK and later; Microsoft presents scripts, small tools, and small applications as suitable uses. [F01; S1, https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps; S2, https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs]
2. You can build and run a C# source file without creating a traditional `.csproj` yourself. The SDK generates the needed project configuration and compiles the source into an ordinary C# application. “Script” describes the lightweight use; this feature does not introduce a C# interpreter. [F01–F02; S1; S2]
3. The current CLI reference explicitly documents `dotnet run --file file.cs`. The `--file` form selects the source file explicitly; without it, when a project is present in the working directory, the documented command can instead run that project and pass the filename as an argument. [F03; S1, “Run applications”]
4. Illustrative use: a short C# file can read a supplied local JSON file with `System.Text.Json` and print it indented. The documented example command is `dotnet run --file pretty.cs -- fixture.json`; `pretty.cs` is the program and `fixture.json` is its argument. This demonstrates a small-tool use, not a fully featured utility with comprehensive error handling. [F04–F05; S1, “Pass arguments”; S3, `source-evidence/example/`]
5. In the recorded local experiment with SDK 10.0.404, the first run of `pretty.cs` stopped after a write to a local `ilcompiler` package cache was denied. A separately saved version, `pretty-no-aot.cs`, with `#:property PublishAot=false` then ran successfully and printed the synthetic fixture indented. This is one session check, not a test by the article’s author or general validation; no external package was installed and no performance was measured. [F11; S3, `source-evidence/example/`, including source, fixture, run metadata, and logs]

### Interpretations
- “Less project work” is a meaning-preserving summary of running a source file without creating the traditional `.csproj` yourself; it does not establish a measured productivity or speed gain. (Facts 1–2)

### Unknowns
- The source provides no performance comparison or measurement of time or effort saved versus a traditional project. The single successful local run establishes only that this example ran under its recorded conditions, not general reliability or compatibility. (Facts 2, 5)
- It does not establish that file-based apps execute interpreted, nor does it compare their runtime behavior with other C# applications; it establishes compilation to an ordinary application and that no new C# interpreter is introduced. (Fact 2)

### Development sequence
- In the recorded experiment, the initial `pretty.cs` run failed at the local cache-write step; a separate `pretty-no-aot.cs` variant with `PublishAot=false` subsequently completed and printed the fixture. This order is explicitly recorded for that session only. (Fact 5)

### Editorial relevance
- Core mechanism and terminology: Facts 1–2. Practical invocation and example: Facts 3–4. Scope of local verification and its failure/success contrast: Fact 5. Limits on productivity and performance claims: Interpretations and Unknowns.