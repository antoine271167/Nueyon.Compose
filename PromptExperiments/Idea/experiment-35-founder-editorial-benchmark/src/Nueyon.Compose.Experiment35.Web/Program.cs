using Nueyon.Compose.Experiment35;

var project = Directory.GetCurrentDirectory();
var root = project;
while (!File.Exists(Path.Combine(root, "Data", "selection.json")))
    root = Directory.GetParent(root)?.FullName ?? throw new InvalidOperationException("Run from the experiment project.");

if (args is ["prepare"] or ["verify"])
{
    ArchivePreparation.Run(root, verify: args[0] == "verify");
    return;
}

var benchmark = new FrozenBenchmark(root);
if (args is ["analyze", var path])
{
    Analysis.Write(benchmark, BenchmarkFiles.Read<Evaluation>(path));
    return;
}

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.ConfigureKestrel(server => server.Listen(System.Net.IPAddress.Loopback, 5035));
builder.Services.AddRazorPages();
builder.Services.AddSingleton(benchmark);
builder.Services.AddSingleton(new EvaluationStore(benchmark, Path.Combine(root, "local-state")));
var app = builder.Build();
app.Use(async (context, next) =>
{
    if (context.Request.Host.Host is not ("127.0.0.1" or "localhost"))
    {
        context.Response.StatusCode = 400;
        return;
    }
    context.Response.Headers.ContentSecurityPolicy = "default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'";
    context.Response.Headers.CacheControl = "no-store";
    context.Response.Headers["Referrer-Policy"] = "no-referrer";
    await next();
});
app.UseStaticFiles();
app.MapRazorPages();
app.Run();
