using System.Globalization;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.VisualBasic.FileIO;
using static Nueyon.Compose.Experiment35.BenchmarkFiles;

namespace Nueyon.Compose.Experiment35;

public static partial class ArchivePreparation
{
    public static void Run(string root, bool verify)
    {
        var archive = Path.Combine(root, "..", "experiment-34-newsworthiness-idea-selection");
        T Archived<T>(string relative) => Read<T>(Path.Combine(archive, relative), ArchiveJson);
        var inventory = Archived<Source[]>("inventory.json").ToDictionary(s => s.Id);
        var plan = Archived<RunPlan>("freeze.json").Plan;
        var sourceHashes = Archived<SourceLock>("source-lock.json").Hashes;
        var ideas = Archived<IdeaSelection[]>("ideas/selections.json");
        var adjudications = Archived<Dictionary<string, Adjudication>>("factual-adjudications.json");
        var discovery = Csv(Path.Combine(archive, "discovery-scores.csv")).ToDictionary(row => row["run"]);
        var preference = Csv(Path.Combine(archive, "paired-preference.csv"));
        var newsworthiness = Csv(Path.Combine(archive, "newsworthiness-scores.csv"));
        string ComposePath(Run run) => $"pipeline/{run.Id}/compose/result.json";
        var bodies = plan.ToDictionary(run => run.Id, run => Archived<ComposeResult>(ComposePath(run)).Content);
        var invalid = plan.Where(run => !Readable(bodies[run.Id])).Select(run => run.Id).Order(StringComparer.Ordinal).ToArray();
        var material = adjudications.Where(entry => entry.Value.Verdict == "F2")
            .Select(entry => entry.Key).Order(StringComparer.Ordinal).ToArray();
        Require(plan.Length == 54 && invalid.Length == 4 && material.Length == 2 &&
            material.All(bodies.ContainsKey), "Historical deliveries and exclusions");
        Require(plan.All(run => (discovery[run.Id]["readable"] == "true") == !invalid.Contains(run.Id) &&
            (discovery[run.Id]["factual"] == "F2") == material.Contains(run.Id)), "Historical validity cross-check");

        var selections = Read<Selection[]>(Path.Combine(root, "Data", "selection.json"));
        Require(selections.Length == 10 && selections.Select(s => s.SourceId).Distinct().Count() == 10,
            "Frozen topic selection");
        Require(selections.Where(s => s.Paired).Select(s => s.SourceId).ToHashSet().SetEquals(
            ideas.Where(i => i.P is not null && i.Q is not null).Select(i => i.Id)), "Coverage of distinct archive pairs");

        var topics = new List<Topic>();
        var pairs = new List<PublicationPair>();
        var keys = new List<TopicKey>();
        foreach (var selection in selections)
        {
            var source = inventory[selection.SourceId];
            var snapshotPath = Path.Combine(archive, source.File);
            var snapshot = File.ReadAllText(snapshotPath);
            Require(Digest(File.ReadAllBytes(snapshotPath)) == source.Sha256 && sourceHashes[source.File] == source.Sha256 &&
                snapshot.StartsWith($"# {source.Title.Trim()}".TrimEnd(), StringComparison.Ordinal) &&
                snapshot.Contains($"Official source: {source.Url}\n", StringComparison.Ordinal) &&
                snapshot.Contains($"Publication date (official RSS UTC): {source.Published:yyyy-MM-dd}", StringComparison.Ordinal) &&
                new Uri(source.Url) is { Scheme: "https", Host: "devblogs.microsoft.com" }, source.Id);
            var topicId = Anonymous("topic", source.Id);
            topics.Add(new Topic(topicId, source.Title.Trim(), selection.Description, source.Published, source.Url));

            var newsReviews = newsworthiness.Where(row => row["id"] == source.Id && row["valid"] == "true").Select(row =>
            {
                var path = $"newsworthiness/raw-reviews/{source.Id}/{row["reviewer"]}/result.json";
                var review = Archived<JsonElement>(path);
                return new NewsReview(path, row["class"], Number(row["weighted"]), review.GetProperty("rationale").GetString()!);
            }).ToArray();
            var articleKeys = new List<ArticleKey>();
            var pairReviews = Array.Empty<PairReview>();
            if (selection.Paired)
            {
                var selected = ideas.Single(i => i.Id == source.Id);
                Require(selected.P?.Id == "P" && selected.Q is not null && selected.P.Token != selected.Q.Token &&
                    selected.ValidAlternatives.Contains(selected.Q.Token), source.Id + " distinct Ideas");
                var articles = new List<Article>();
                foreach (var (condition, candidate) in new[] { ("P", selected.P!), ("Q", selected.Q!) })
                {
                    var ideaDirectory = $"ideas/{(condition == "P" ? "production" : "alternatives")}/{source.Id}";
                    var ideaPath = $"{ideaDirectory}/result.json";
                    if (condition == "P")
                        Require(Archived<ValidationTrace>($"{ideaDirectory}/validation-trace.json").Status == "accepted" &&
                            Archived<Idea[]>(ideaPath)[0] == candidate.Idea, source.Id + " accepted Idea");
                    else
                        Require(Archived<Alternatives>(ideaPath).Candidates.Contains(candidate.Idea), source.Id + " alternative Idea");

                    var run = plan.Single(r => r.Subject == source.Id && r.Condition == condition && r.Rep == 1);
                    var researchPath = $"pipeline/{run.Id}/research/input.json";
                    var research = Archived<ResearchInput>(researchPath);
                    Require(research.SelectedIdea.Idea == candidate.Idea && research.Input.Content == FrozenExcerpt(snapshot) &&
                        !invalid.Contains(run.Id) && !material.Contains(run.Id), run.Id);
                    var id = Anonymous("article", run.Id);
                    articles.Add(new Article(id, bodies[run.Id]));
                    var reviewPath = $"reviews/discovery/{Digest("editorial" + run.Id)[..16]}/result.json";
                    var scores = discovery[run.Id];
                    articleKeys.Add(new ArticleKey(id, run, candidate, ComposePath(run), researchPath, ideaPath,
                        reviewPath, Number(scores["discovery"]), (int?)Number(scores["curiosity"]),
                        Archived<JsonElement>(reviewPath)));
                }
                pairs.Add(new PublicationPair(topicId, articles.OrderBy(a => a.Id, StringComparer.Ordinal).ToArray()));
                pairReviews = preference.Where(row => row["subject"] == source.Id && row["rep"] == "1")
                    .Select(row => new PairReview(
                        $"reviews/preference/{Digest("pair" + articleKeys[0].Run.Id)[..16]}/{row["reviewer"]}/result.json",
                        row["chosen"], row["reason"])).ToArray();
                Require(pairReviews.Length == 2 && pairReviews.All(r => File.Exists(Path.Combine(archive, r.ReviewPath))),
                    source.Id + " preference review provenance");
            }
            var reason = selection.Paired ? "All eligible distinct-Idea subjects; shared first draw." :
                source.Id == "nuget-staged-publishing" ? "Source-only package publishing release; no frozen distinct Q." :
                "Required historical builder skills anchor; no Experiment 34 Compose runs.";
            keys.Add(new TopicKey(topicId, source, reason, newsReviews, articleKeys.ToArray(), pairReviews));
        }

        var dataset = Serialize(new Dataset("1", topics.ToArray(), pairs.ToArray()));
        var key = Serialize(new AnswerKey(Digest(dataset), keys.ToArray()));
        var manifest = Serialize(new Manifest(Digest(dataset), Digest(key), topics.Count, pairs.Count, invalid, material));
        foreach (var (name, bytes) in new[] { ("Data/benchmark.json", dataset), ("Private/answer-key.json", key),
            ("Data/dataset-manifest.json", manifest) })
        {
            var path = Path.Combine(root, name);
            if (verify)
                Require(File.ReadAllBytes(path).AsSpan().SequenceEqual(bytes), name);
            else
            {
                Directory.CreateDirectory(Path.GetDirectoryName(path)!);
                File.WriteAllBytes(path, bytes);
            }
        }
        Console.WriteLine($"{topics.Count} topics, {pairs.Count} pairs, {invalid.Length} invalid and {material.Length} material-error runs.");
    }

    private static string FrozenExcerpt(string source) => source.Length <= 16000 ? source :
        source[..source.LastIndexOf('\n', 16000)] + "\n[End of frozen excerpt. Full normalized snapshot archived.]\n";

    private static string Anonymous(string kind, string id) => Digest($"founder35/{kind}/{id}")[..16];
    private static double? Number(string value) => double.TryParse(value, CultureInfo.InvariantCulture, out var number) ? number : null;
    public static bool Readable(string? body) => !string.IsNullOrWhiteSpace(body) && !SerializedBody().IsMatch(body);
    [GeneratedRegex(@"^\s*(\{|\[\s*\{|\x60{3}(?:json)?\s*\{)", RegexOptions.IgnoreCase)]
    private static partial Regex SerializedBody();

    private static void Require(bool condition, string evidence)
    {
        if (!condition)
            throw new InvalidDataException($"Archive verification failed for {evidence}.");
    }

    private static List<Dictionary<string, string>> Csv(string path)
    {
        using var parser = new TextFieldParser(path);
        parser.SetDelimiters(",");
        var headers = parser.ReadFields()!;
        var rows = new List<Dictionary<string, string>>();
        while (!parser.EndOfData)
            rows.Add(headers.Zip(parser.ReadFields()!).ToDictionary(pair => pair.First, pair => pair.Second));
        return rows;
    }
}
