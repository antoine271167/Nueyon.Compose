using System.Text.Json;

namespace Nueyon.Compose.Experiment35.Tests;

public sealed class BenchmarkTests : IDisposable
{
    internal static string Root { get; } = FindRoot();
    private readonly FrozenBenchmark benchmark = new(Root);
    private readonly DirectoryInfo scratch = Directory.CreateTempSubdirectory("founder35-tests-");

    private static string FindRoot()
    {
        var folder = new DirectoryInfo(AppContext.BaseDirectory);
        while (!File.Exists(Path.Combine(folder.FullName, "Data", "selection.json")))
            folder = folder.Parent!;
        return folder.FullName;
    }

    [Fact]
    public void FrozenDatasetMatchesEveryArchiveArtifact() => ArchivePreparation.Run(Root, verify: true);

    [Fact]
    public void DatasetIncludesSourceOnlyAnchorAndNoExcludedArticles()
    {
        var key = BenchmarkFiles.Read<AnswerKey>(Path.Combine(Root, "Private", "answer-key.json"));
        var anchor = Assert.Single(key.Topics, t => t.Source.Id.Contains("agent-framework-skills"));
        Assert.Empty(anchor.Articles);
        Assert.DoesNotContain(benchmark.Dataset.Pairs, p => p.TopicId == anchor.TopicId);
        Assert.Equal(10, benchmark.Dataset.Topics.Length);
        Assert.Equal(8, benchmark.Dataset.Pairs.Length);
        var articles = key.Topics.SelectMany(t => t.Articles).ToArray();
        Assert.Equal(16, articles.Select(a => a.ArticleId).Distinct().Count());
        Assert.All(articles, a =>
        {
            Assert.DoesNotContain(a.Run.Id, benchmark.Manifest.InvalidRuns);
            Assert.DoesNotContain(a.Run.Id, benchmark.Manifest.MaterialErrorRuns);
            Assert.Equal(a.Run.Condition == "P", a.Candidate.Id == "P");
        });
        Assert.All(benchmark.Dataset.Pairs.SelectMany(p => p.Articles), a => Assert.True(ArchivePreparation.Readable(a.Body)));
    }

    [Fact]
    public void RandomizationSurvivesPersistenceAndPortability()
    {
        var store = new EvaluationStore(benchmark, scratch.FullName);
        var original = store.Create();
        var id = original.TopicOrder[0];
        original.News[id] = new NewsAnswer(4, Novelty.Partly, null, null);
        var slot = store.Start(original);
        var restored = new EvaluationStore(benchmark, scratch.FullName).Load(slot)!;
        Assert.Equal(original.PairOrder, restored.PairOrder);
        Assert.Equal(original.TopicOrder, restored.TopicOrder);
        Assert.Equal(original.News[id], restored.News[id]);
        var imported = JsonSerializer.Deserialize<Evaluation>(BenchmarkFiles.Serialize(restored), BenchmarkFiles.Json)!;
        store.Validate(imported);
        Assert.Equal(original.PairOrder, imported.PairOrder);
        Assert.Equal(original.PairOrder, EvaluationStore.Assign(benchmark.Dataset, original.Seed).Pairs);
        Assert.True(store.Save(slot, restored with { Revision = 1 }));
        Assert.False(store.Save(slot, restored with { Revision = 1 }));
    }

    [Fact]
    public void ImportRejectsIncompatibleAndCorruptedRecords()
    {
        var store = new EvaluationStore(benchmark, scratch.FullName);
        var state = store.Create();
        Assert.Throws<InvalidDataException>(() => store.Validate(state with { DatasetVersion = "later" }));
        Assert.Throws<InvalidDataException>(() => store.Validate(state with { DatasetHash = "mismatch" }));
        Assert.Throws<InvalidDataException>(() => store.Validate(state with { TopicOrder = state.TopicOrder.Reverse().ToArray() }));
        var swap = state.PairOrder[0];
        var pairs = state.PairOrder.ToArray();
        pairs[0] = swap with { X = swap.Y, Y = swap.X };
        Assert.Throws<InvalidDataException>(() => store.Validate(state with { PairOrder = pairs }));
        Assert.Throws<InvalidDataException>(() => store.Validate(state with { Round = 2 }));
        state.News[state.TopicOrder[0]] = new NewsAnswer(6, null, null, null);
        Assert.Throws<InvalidDataException>(() => store.Validate(state));
        state.News.Clear();
        state.News["unknown"] = new NewsAnswer(null, null, null, null);
        Assert.Throws<InvalidDataException>(() => store.Validate(state));
    }

    [Fact]
    public void AnalysisRequiresFinalizationAndPreservesMissingAnswers()
    {
        foreach (var file in new[] { "Data/dataset-manifest.json", "Data/benchmark.json", "Private/answer-key.json" })
        {
            var destination = Path.Combine(scratch.FullName, file);
            Directory.CreateDirectory(Path.GetDirectoryName(destination)!);
            File.Copy(Path.Combine(Root, file), destination);
        }
        var copy = new FrozenBenchmark(scratch.FullName);
        var state = new EvaluationStore(copy, scratch.FullName).Create();
        Assert.Throws<InvalidDataException>(() => Analysis.Compare(copy, state));
        var assignment = state.PairOrder[0];
        var key = BenchmarkFiles.Read<AnswerKey>(Path.Combine(Root, "Private", "answer-key.json"));
        var q = key.Topics.Single(t => t.TopicId == assignment.TopicId).Articles.Single(a => a.Run.Condition == "Q");
        state.News[assignment.TopicId] = new NewsAnswer(5, null, Click.Yes, "Fixture comment");
        foreach (var pair in state.PairOrder)
            state.Publications[pair.TopicId] = new PairAnswer(null, null, null, null, null, null);
        state.Publications[assignment.TopicId] = new PairAnswer(
            assignment.X == q.ArticleId ? Preference.X : Preference.Y, 5, 5, Click.Yes, Click.Yes, null);
        state = state with { Round = 2, NewsSubmitted = state.Created, Finalized = state.Created };
        var row = Assert.Single(Analysis.Compare(copy, state), s => s.Topic.Id == assignment.TopicId);
        Assert.Equal("Q", row.PreferredCondition);
        Assert.Contains("novelty", row.Missing);
        Assert.Contains("D2", row.Diagnoses);
        Assert.Contains("D4", row.Diagnoses);
        Analysis.Write(copy, state);
        foreach (var name in new[] { "report.md", "results.json", "subject-comparison.csv" })
            Assert.True(File.Exists(Path.Combine(scratch.FullName, "analysis", name)));
        Assert.Contains("Fixture comment", File.ReadAllText(Path.Combine(scratch.FullName, "analysis", "report.md")));
    }

    [Fact]
    public void MarkdownDoesNotExecuteEmbeddedContentOrLoadRemoteAssets()
    {
        using var buffer = new StringWriter();
        ArticleMarkdown.Render("# Heading\n\n- **item**\n\n<svg onload=alert(1)>\n\n" +
            "[unsafe](javascript:alert)\n\n```cs\nConsole.WriteLine(\"hello\");\n```")
            .WriteTo(buffer, System.Text.Encodings.Web.HtmlEncoder.Default);
        var html = buffer.ToString();
        Assert.Contains("<h3>Heading</h3>", html);
        Assert.Contains("<li><strong>item</strong></li>", html);
        Assert.Contains("<pre><code>", html);
        Assert.Contains("&lt;svg", html);
        Assert.DoesNotContain("<svg", html);
        Assert.DoesNotContain("href=\"javascript:", html);
    }

    public void Dispose() => scratch.Delete(recursive: true);
}
