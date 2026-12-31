using System.Diagnostics;
using System.Security.Cryptography;
using System.Text.Json;
using Microsoft.Extensions.Configuration;
using Nueyon.Compose.Infrastructure.Agents;

if (args.Length != 3) return 2;
var root = Path.GetFullPath(args[0]);
var run = Path.GetFullPath(args[1]);
var configDir = Path.GetFullPath(args[2]);
var config = new ConfigurationBuilder().SetBasePath(configDir)
    .AddJsonFile("appsettings.json", false, false)
    .AddJsonFile($"appsettings.{Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production"}.json", true, false)
    .AddEnvironmentVariables().AddUserSecrets(typeof(Program).Assembly, true).Build();
var key = config["OpenAI:ApiKey"];
var model = config["OpenAI:Model"];
if (model != "gpt-6-luna" || string.IsNullOrWhiteSpace(key))
{
    Console.Error.WriteLine("Missing expected model configuration or credential.");
    return 3;
}
var output = Path.Combine(run, "model-output.md");
var metadata = Path.Combine(run, "execution-metadata.json");
if (File.Exists(output) || File.Exists(metadata))
{
    Console.Error.WriteLine("Refusing to overwrite previous execution.");
    return 4;
}
var promptPath = Path.Combine(root, "editor-prompt.md");
var inputPath = Path.Combine(run, "editor-input.md");
var prompt = await File.ReadAllTextAsync(promptPath);
var input = await File.ReadAllTextAsync(inputPath);
var promptSha = Convert.ToHexString(SHA256.HashData(await File.ReadAllBytesAsync(promptPath)));
var inputSha = Convert.ToHexString(SHA256.HashData(await File.ReadAllBytesAsync(inputPath)));
var startUtc = DateTimeOffset.UtcNow;
var sw = Stopwatch.StartNew();
bool valid = false;
string? error = null;
object? usage = null;
try
{
    var agent = OpenAiAgentFactory.CreateOpenAiAgent(key, model, prompt);
    // One new independent agent and one call; Markdown text response, no structured Compose JSON schema.
    var response = await agent.RunAsync(input);
    await File.WriteAllTextAsync(output, response.Text);
    valid = !string.IsNullOrWhiteSpace(response.Text);
    if (valid) await File.WriteAllTextAsync(Path.Combine(run, "revised-article.md"), response.Text);
    usage = response.GetType().GetProperty("Usage")?.GetValue(response);
}
catch (Exception ex)
{
    // Do not dump request/credential-bearing exception details.
    error = ex.GetType().FullName;
    var status = ex.GetType().GetProperty("Status")?.GetValue(ex);
    if (status is not null) error += " status=" + status;
}
sw.Stop();
var record = new { configuredModel = model, runtime = "production OpenAiAgentFactory / MAF, isolated Markdown runner", startUtc, elapsedMs = sw.ElapsedMilliseconds, valid, error, usage, promptSha256 = promptSha, inputSha256 = inputSha, runnerRetries = 0 };
await File.WriteAllTextAsync(metadata, JsonSerializer.Serialize(record, new JsonSerializerOptions { WriteIndented = true }));
Console.WriteLine($"Model invocation: valid={valid}; elapsedMs={sw.ElapsedMilliseconds}; error={error}");
return valid ? 0 : 1;
