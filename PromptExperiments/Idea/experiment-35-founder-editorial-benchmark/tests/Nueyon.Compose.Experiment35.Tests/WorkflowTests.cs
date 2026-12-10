using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace Nueyon.Compose.Experiment35.Tests;

public sealed class WorkflowTests
{
    [Fact]
    public async Task HttpWorkflowSurvivesRestartAndKeepsKeyPrivate()
    {
        var root = BenchmarkTests.Root;
        var scratch = Directory.CreateTempSubdirectory("founder35-http-");
        Process? server = null;
        try
        {
            foreach (var (source, target) in new[]
            {
                ("Data/selection.json", "Data/selection.json"), ("Data/benchmark.json", "Data/benchmark.json"),
                ("Data/dataset-manifest.json", "Data/dataset-manifest.json"), ("Private/answer-key.json", "Private/answer-key.json"),
                ("src/Nueyon.Compose.Experiment35.Web/wwwroot/benchmark.css", "wwwroot/benchmark.css")
            })
            {
                Directory.CreateDirectory(Path.GetDirectoryName(Path.Combine(scratch.FullName, target))!);
                File.Copy(Path.Combine(root, source), Path.Combine(scratch.FullName, target));
            }
            using var client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false })
            {
                BaseAddress = new Uri("http://127.0.0.1:5035"), Timeout = TimeSpan.FromSeconds(5)
            };
            server = await Start(scratch, client);
            var landing = await client.GetStringAsync("/");
            Assert.Contains("Start evaluation", landing);
            Assert.Contains("href=\"/benchmark.css\"", landing);
            Assert.DoesNotMatch("<(?:script|link)[^>]+https?://", landing);
            Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/benchmark.css")).StatusCode);
            Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/Private/answer-key.json")).StatusCode);
            Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/Data/benchmark.json")).StatusCode);
            using var start = await Post(client, "Start", landing);
            Assert.Equal(HttpStatusCode.Redirect, start.StatusCode);
            Assert.Contains("httponly", string.Join(" ", start.Headers.GetValues("Set-Cookie")), StringComparison.OrdinalIgnoreCase);
            var newsPage = await client.GetStringAsync("/");
            Assert.DoesNotContain("Publication X", newsPage);
            using var early = await Post(client, "Finalize", newsPage, ("Revision", "0"), ("confirm", "true"));
            Assert.Contains("explicitly confirm", await early.Content.ReadAsStringAsync());
            await Save(client, newsPage, "next", ("Interest", "4"), ("Novelty", "Yes"), ("Click", "Maybe"));
            var progress = await client.GetStringAsync("/?handler=Export");
            var before = JsonSerializer.Deserialize<Evaluation>(progress, BenchmarkFiles.Json)!;
            Assert.Equal(4, before.News[before.TopicOrder[0]].Interest);
            Assert.Null(before.Finalized);
            Assert.DoesNotContain("discovery", progress, StringComparison.OrdinalIgnoreCase);
            Assert.DoesNotContain("answer-key", progress, StringComparison.OrdinalIgnoreCase);

            Stop(server);
            server = null;
            server = await Start(scratch, client);
            Assert.Equal(progress, await client.GetStringAsync("/?handler=Export"));
            var current = await client.GetStringAsync("/");
            using var unconfirmed = await Import(client, current, progress, false);
            Assert.Contains("Confirm", await unconfirmed.Content.ReadAsStringAsync());
            using var restored = await Import(client, current, progress, true);
            Assert.Equal(HttpStatusCode.Redirect, restored.StatusCode);
            Assert.Equal(progress, await client.GetStringAsync("/?handler=Export"));

            for (var i = 1; i < before.TopicOrder.Length; i++)
                await Save(client, await client.GetStringAsync("/"), i == before.TopicOrder.Length - 1 ? "publications" : "next");
            var articlePage = await client.GetStringAsync("/");
            Assert.Contains("Publication X", articlePage);
            Assert.Contains("Publication Y", articlePage);
            Assert.DoesNotContain("historical", articlePage, StringComparison.OrdinalIgnoreCase);
            for (var i = 0; i < before.PairOrder.Length; i++)
                await Save(client, await client.GetStringAsync("/"), i == before.PairOrder.Length - 1 ? "review" : "next",
                    ("Preference", "X"), ("InterestX", "5"));
            var review = await client.GetStringAsync("/?review=true");
            using var finalize = await Post(client, "Finalize", review, ("Revision", Revision(review)), ("confirm", "true"));
            Assert.Equal(HttpStatusCode.Redirect, finalize.StatusCode);
            Assert.Contains("Your evaluation is saved", await client.GetStringAsync("/"));
            using var export = await client.GetAsync("/?handler=Export");
            Assert.Contains("founder35-results-", export.Content.Headers.ContentDisposition!.FileName);
            var final = JsonSerializer.Deserialize<Evaluation>(await export.Content.ReadAsStringAsync(), BenchmarkFiles.Json)!;
            Assert.NotNull(final.Finalized);
            Assert.Equal(before.PairOrder, final.PairOrder);
            Assert.Null(final.Publications[final.PairOrder[0].TopicId].ClickX);
            Assert.Equal(HttpStatusCode.NotFound, (await client.GetAsync("/Private/answer-key.json")).StatusCode);
        }
        finally
        {
            if (server is not null) Stop(server);
            scratch.Delete(recursive: true);
        }
    }

    private static async Task Save(HttpClient client, string html, string move, params (string, string)[] answers)
    {
        using var response = await Post(client, "Save", html, [("move", move), ("Revision", Revision(html)), .. answers]);
        Assert.True(response.StatusCode == HttpStatusCode.Redirect, await response.Content.ReadAsStringAsync());
    }

    private static string Token(string html) => Regex.Match(html, "name=\"__RequestVerificationToken\"[^>]*value=\"([^\"]+)\"").Groups[1].Value;
    private static string Revision(string html) => Regex.Match(html, "name=\"Revision\" value=\"([^\"]+)\"").Groups[1].Value;

    private static Task<HttpResponseMessage> Post(HttpClient client, string handler, string html, params (string, string)[] values) =>
        client.PostAsync($"/?handler={handler}", new FormUrlEncodedContent(
            values.Append(("__RequestVerificationToken", Token(html))).Select(p => KeyValuePair.Create(p.Item1, p.Item2))));

    private static async Task<HttpResponseMessage> Import(HttpClient client, string html, string json, bool confirm)
    {
        using var form = new MultipartFormDataContent();
        form.Add(new StringContent(Token(html)), "__RequestVerificationToken");
        form.Add(new StringContent(json, Encoding.UTF8, "application/json"), "export", "progress.json");
        if (confirm) form.Add(new StringContent("true"), "replace");
        return await client.PostAsync("/?handler=Import", form);
    }

    private static async Task<Process> Start(DirectoryInfo scratch, HttpClient client)
    {
        var output = Directory.EnumerateFiles(Path.Combine(BenchmarkTests.Root, "src"), "Nueyon.Compose.Experiment35.Web.runtimeconfig.json",
            SearchOption.AllDirectories).Single(path => path.Contains(
                Path.Combine("bin", new DirectoryInfo(AppContext.BaseDirectory).Parent!.Name, "net10.0")));
        var info = new ProcessStartInfo("dotnet")
        {
            WorkingDirectory = scratch.FullName, UseShellExecute = false, CreateNoWindow = true,
            RedirectStandardOutput = true, RedirectStandardError = true
        };
        info.ArgumentList.Add(Path.Combine(Path.GetDirectoryName(output)!, "Nueyon.Compose.Experiment35.Web.dll"));
        var process = Process.Start(info)!;
        process.BeginOutputReadLine();
        var errors = process.StandardError.ReadToEndAsync();
        for (var attempt = 0; attempt < 80 && !process.HasExited; attempt++)
        {
            try
            {
                using var response = await client.GetAsync("/");
                if (response.IsSuccessStatusCode && !process.HasExited) return process;
            }
            catch (HttpRequestException) { }
            await Task.Delay(100);
        }
        if (!process.HasExited) process.Kill();
        process.WaitForExit();
        process.Dispose();
        throw new InvalidOperationException($"Could not start benchmark: {await errors}");
    }

    private static void Stop(Process process)
    {
        if (!process.HasExited) process.Kill();
        process.WaitForExit();
        process.Dispose();
    }
}
