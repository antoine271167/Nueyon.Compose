# What “C# as a Script” Means in .NET 10

File-based apps, available from the .NET 10 SDK, let developers build and run a C# source file without creating a traditional `.csproj` file themselves. The setup is not eliminated: the SDK generates the project configuration and compiles the code into a regular C# application.

Here, “C# as a script” describes the lightweight way the source file is used. It does not mean the code runs in an interpreter.