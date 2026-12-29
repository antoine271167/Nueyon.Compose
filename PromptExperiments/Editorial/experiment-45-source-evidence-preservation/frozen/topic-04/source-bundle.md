# C# 14 extension members

Source date: reviewed 2026-12-23. Original authoritative references:
S1 https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14
S2 https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/extension-methods
S3 https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/extension

- C# 14 is supported on .NET 10; .NET 10 SDK provides the language version. [S1]
- C# 14 adds extension blocks. Previously the conventional syntax declared a static extension method with a this-modified first parameter. That syntax remains available. [S1, S2]
- Extension blocks reside in a non-nested, non-generic static class. They can provide methods and properties as if members of an existing type, without changing its original declaration. Both instance and static extensions are supported; operator support is also documented. [S1, S2, S3]
- Extension members are visible when the relevant namespace is in scope. Existing instance members take precedence over extension members. Extension methods are static methods; their instance-like invocation does not change the original type. [S2]
- Practical illustration (constructed here from documented syntax, not a reported benchmark or user experience): a project that repeatedly normalizes whitespace in strings can group related extension properties and methods. Example:
```csharp
public static class TextExtensions
{
    extension(string value)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(value);
        public string Trimmed() => value.Trim();
    }
}
```
In a scope importing the namespace, code can use `"  ".IsBlank` and `" hello ".Trimmed()`; the extension property and method are separate members for one receiver type. This is illustrative code, not a claim of superior runtime performance. [Syntax: S2, S3]
- The docs establish syntax and capabilities, not a measured productivity or performance advantage for any application.

