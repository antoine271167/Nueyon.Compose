### Facts
1. File-based apps are available with the .NET 10 SDK and later; Microsoft describes scripts, small tools, and small applications as suitable uses. [F01; S1 introduction; S2 introduction and requirements]
2. A developer can build and run a C# source file without creating a traditional `.csproj` file. The SDK generates the required project configuration and compiles the source into an ordinary C# application. [F01-F02; S1 introduction and "Build applications"; S2 "Create a file-based app"]
3. "C# as script" is an informal description of this lightweight use: the source says this feature does not introduce a C# interpreter. Its described components are the source file, .NET CLI/SDK, generated project configuration, compiler, and executable result. [F02; S1 introduction; S2 "Create a file-based app"]
4. The evidence gives no performance benchmark for file-based apps. [F09; S3]
5. A local check with SDK 10.0.404 had a first run stop because writing to a local `ilcompiler` package cache was denied; a separately saved version using `#:property PublishAot=false` then ran successfully on a synthetic JSON fixture. The check was one session experiment, not a test by the named author or general validation. [F11; S3]
### Interpretations
- The reduced project setup means not having to create a traditional `.csproj` oneself; it does not mean project configuration or compilation is absent. [Facts 2-3]
### Unknowns
- The source does not quantify how much time or project work this saves compared with a conventional project workflow.
- The source provides no performance comparison. The single local check in Fact 5 does not establish general reliability or performance.
- The interpreter claim is limited to what this .NET feature introduces; the source does not support broader claims about interpreters outside this feature.
### Development sequence
- As documented, a developer supplies a C# source file; the SDK generates project configuration and compiles it, producing an ordinary C# application. [Facts 2-3]
### Editorial relevance
- Core claim and distinction: Facts 1-3; Interpretation 1.
- Scope and evidence limits: Facts 4-5; Unknowns.
