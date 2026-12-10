using System.Globalization;
using System.Text;
using static Nueyon.Compose.Experiment35.BenchmarkFiles;

namespace Nueyon.Compose.Experiment35;

public static class Analysis
{
    public sealed record ArticleComparison(ArticleKey Historical, int? Interest, Click? Click);
    public sealed record SubjectResult(Topic Topic, NewsAnswer? News, PairAnswer? Publications, string? PreferredCondition,
        ArticleComparison? X, ArticleComparison? Y, NewsReview[] NewsReviews, PairReview[] PairReviews,
        string[] Differences, string[] Diagnoses, string[] Missing);

    public static SubjectResult[] Compare(FrozenBenchmark benchmark, Evaluation state)
    {
        new EvaluationStore(benchmark, "").Validate(state);
        if (state.Finalized is null)
            throw new InvalidDataException("Finalize the assessment before running analysis.");

        var keyPath = Path.Combine(benchmark.Root, "Private", "answer-key.json");
        var keyBytes = File.ReadAllBytes(keyPath);
        if (Digest(keyBytes) != benchmark.Manifest.AnswerKeyHash)
            throw new InvalidDataException("Answer key hash mismatch.");
        var key = Read<AnswerKey>(keyPath);
        if (key.DatasetHash != state.DatasetHash)
            throw new InvalidDataException("Answer key dataset mismatch.");

        return benchmark.Dataset.Topics.Select(topic =>
        {
            var identity = key.Topics.Single(t => t.TopicId == topic.Id);
            var assignment = state.PairOrder.SingleOrDefault(p => p.TopicId == topic.Id);
            var news = state.News.GetValueOrDefault(topic.Id);
            var pair = state.Publications.GetValueOrDefault(topic.Id);
            var x = assignment is null ? null : new ArticleComparison(
                identity.Articles.Single(a => a.ArticleId == assignment.X), pair?.InterestX, pair?.ClickX);
            var y = assignment is null ? null : new ArticleComparison(
                identity.Articles.Single(a => a.ArticleId == assignment.Y), pair?.InterestY, pair?.ClickY);
            var preferred = pair?.Preference switch
            {
                Preference.X => x?.Historical.Run.Condition,
                Preference.Y => y?.Historical.Run.Condition,
                _ => null
            };
            var differences = new List<string>();
            var diagnoses = new List<string>();
            var missing = new List<string>();
            void Missing(string field, object? value)
            {
                if (value is null || value is string text && string.IsNullOrWhiteSpace(text))
                    missing.Add(field);
            }
            Missing("news interest", news?.Interest);
            Missing("novelty", news?.Novelty);
            Missing("source click", news?.Click);
            Missing("news comment", news?.Comment);

            var modelNews = identity.NewsReviews.Select(r => r.Weighted).DefaultIfEmpty().Average();
            if (Apart(news?.Interest, modelNews))
                differences.Add("News interest differs from mean weighted newsworthiness by at least 2 scale points.");
            if (assignment is not null)
            {
                Missing("preference", pair?.Preference);
                Missing("X interest", pair?.InterestX);
                Missing("Y interest", pair?.InterestY);
                Missing("X click", pair?.ClickX);
                Missing("Y click", pair?.ClickY);
                Missing("publication comment", pair?.Comment);
                var opposing = preferred == "P" ? "Q" : "P";
                if (preferred is not null && identity.PairReviews.Length == 2 && identity.PairReviews.All(r => r.Choice == opposing))
                    differences.Add("Both historical pair reviewers preferred the opposite condition.");
                foreach (var (label, article) in new[] { ("X", x!), ("Y", y!) })
                {
                    if (Apart(article.Interest, article.Historical.Discovery))
                        differences.Add($"{label} interest differs from model discovery quality by at least 2 scale points.");
                    if (article.Click is Click.Yes && article.Historical.Curiosity is <= 2 ||
                        article.Click is Click.No && article.Historical.Curiosity is >= 4)
                        differences.Add($"{label} click intention and model curiosity point in opposite directions.");
                }
            }

            if (news?.Interest is <= 2) diagnoses.Add("D1");
            if (news?.Interest is >= 4 && preferred == "Q") diagnoses.Add("D2");
            if (news?.Interest is >= 4 && pair?.InterestX is <= 2 && pair.InterestY is <= 2 &&
                pair.ClickX == Click.No && pair.ClickY == Click.No) diagnoses.Add("D3");
            if (pair is { InterestX: >= 4, ClickX: Click.Yes } or { InterestY: >= 4, ClickY: Click.Yes }) diagnoses.Add("D4");
            if (differences.Count > 0) diagnoses.Add("D5");
            if (diagnoses.Count == 0) diagnoses.Add("D6");
            return new SubjectResult(topic, news, pair, preferred, x, y, identity.NewsReviews, identity.PairReviews,
                differences.ToArray(), diagnoses.ToArray(), missing.ToArray());
        }).ToArray();
    }

    private static bool Apart(int? human, double? model) => Math.Abs((human - model) ?? 0) >= 2;

    public static void Write(FrozenBenchmark benchmark, Evaluation state)
    {
        var subjects = Compare(benchmark, state);
        if (!subjects.Any(s => s.News is { Interest: not null } or { Novelty: not null } or { Click: not null } ||
            s.Publications is { Preference: not null } or { InterestX: not null } or { InterestY: not null } or
                { ClickX: not null } or { ClickY: not null } ||
            !string.IsNullOrWhiteSpace(s.News?.Comment) || !string.IsNullOrWhiteSpace(s.Publications?.Comment)))
            throw new InvalidDataException("The finalized export contains no human responses.");

        var articles = subjects.SelectMany(s => new[] { s.X, s.Y }).OfType<ArticleComparison>().ToArray();
        var summary = new
        {
            NewsInterest = subjects.Select(s => s.News?.Interest).Average(),
            SourceClicks = Counts(subjects.Select(s => s.News?.Click)),
            Preferences = Counts(subjects.Where(s => s.X is not null).Select(s => s.Publications?.Preference)),
            ProductionPreferences = subjects.Count(s => s.PreferredCondition == "P"),
            AlternativePreferences = subjects.Count(s => s.PreferredCondition == "Q"),
            PoorPairs = subjects.Where(s => s.Publications is { InterestX: <= 2, InterestY: <= 2 })
                .Select(s => s.Topic.Title).ToArray(),
            ByCondition = new[] { "P", "Q" }.Select(condition =>
            {
                var group = articles.Where(a => a.Historical.Run.Condition == condition).ToArray();
                return new { Condition = condition, MeanInterest = group.Select(a => a.Interest).Average(), MissingInterest = group.Count(a => a.Interest is null),
                    Clicks = Counts(group.Select(a => a.Click)) };
            }).ToArray(),
            Missing = subjects.SelectMany(s => s.Missing).GroupBy(field => field).ToDictionary(g => g.Key, g => g.Count())
        };
        var directory = Path.Combine(benchmark.Root, "analysis");
        Directory.CreateDirectory(directory);
        File.WriteAllBytes(Path.Combine(directory, "results.json"), Serialize(new
        {
            state.EvaluationId, state.DatasetHash, state.Finalized, state.Seed, Summary = summary, Subjects = subjects
        }));

        string Csv(object? value)
        {
            var text = Convert.ToString(value, CultureInfo.InvariantCulture) ?? "";
            return "\"" + text.Replace("\"", "\"\"") + "\"";
        }

        string Format(double? value) => value?.ToString("0.00", CultureInfo.InvariantCulture) ?? "unanswered";
        var csv = new StringBuilder("topic_id,source_url,news_interest,novelty,source_click,x_condition,y_condition,preference,preferred_condition,x_interest,y_interest,x_click,y_click,diagnoses,missing\n");
        var report = new StringBuilder("# Founder editorial benchmark · results\n\n");
        report.AppendLine("One evaluator. The archive comparison is descriptive and uses distinct constructs. Downstream draws can contribute to preference differences.").AppendLine();
        report.AppendLine($"- Mean news interest: {Format(summary.NewsInterest)} (rated {subjects.Count(s => s.News?.Interest is not null)} / {subjects.Length}).");
        report.AppendLine($"- Source clicks: {Describe(summary.SourceClicks)}");
        report.AppendLine($"- Pair preferences: {Describe(summary.Preferences)}. P: {summary.ProductionPreferences}. Q: {summary.AlternativePreferences}.");
        foreach (var condition in summary.ByCondition)
            report.AppendLine($"- {condition.Condition} mean Article interest: {Format(condition.MeanInterest)} (rated {benchmark.Dataset.Pairs.Length - condition.MissingInterest} / {benchmark.Dataset.Pairs.Length}). Clicks: {Describe(condition.Clicks)}.");
        report.AppendLine($"- Both Articles rated 1–2: {(summary.PoorPairs.Length == 0 ? "none" : string.Join(", ", summary.PoorPairs))}.");
        report.AppendLine($"- Missing responses: {Describe(summary.Missing)}.").AppendLine();
        foreach (var s in subjects)
        {
            csv.AppendLine(string.Join(",", new object?[] { s.Topic.Id, s.Topic.Url, s.News?.Interest, s.News?.Novelty, s.News?.Click,
                s.X?.Historical.Run.Condition, s.Y?.Historical.Run.Condition, s.Publications?.Preference, s.PreferredCondition,
                s.X?.Interest, s.Y?.Interest, s.X?.Click, s.Y?.Click, string.Join(" ", s.Diagnoses), string.Join(" / ", s.Missing) }.Select(Csv)));
            report.AppendLine($"## {s.Topic.Title}").AppendLine();
            report.AppendLine($"**Founder** · News interest {s.News?.Interest}, novelty {s.News?.Novelty}, source click {s.News?.Click}, preference {s.Publications?.Preference} {s.PreferredCondition}.");
            Quote(report, s.News?.Comment);
            Quote(report, s.Publications?.Comment);
            foreach (var (label, article) in new[] { ("X", s.X), ("Y", s.Y) })
            {
                if (article is null) continue;
                report.AppendLine($"- {label} = {article.Historical.Run.Condition}, founder interest {article.Interest}, click {article.Click}. Historical discovery {article.Historical.Discovery}, curiosity {article.Historical.Curiosity}.");
                foreach (var property in article.Historical.DiscoveryReview.EnumerateObject().Where(p => p.Value.ValueKind == System.Text.Json.JsonValueKind.String))
                    Quote(report, $"{property.Name}: {property.Value.GetString()}");
            }
            report.AppendLine().AppendLine("**Historical model explanations**").AppendLine();
            foreach (var review in s.NewsReviews)
                Quote(report, $"{review.Category} ({Format(review.Weighted)}): {review.Rationale}");
            foreach (var review in s.PairReviews)
                Quote(report, $"{review.Choice}: {review.Reason}");
            report.AppendLine().AppendLine($"**Diagnostic observations** · {string.Join(", ", s.Diagnoses)}.");
            foreach (var difference in s.Differences)
                report.AppendLine($"- {difference}");
            if (s.Missing.Length > 0)
                report.AppendLine($"- Missing: {string.Join(", ", s.Missing)}.");
            report.AppendLine();
        }
        File.WriteAllText(Path.Combine(directory, "subject-comparison.csv"), csv.ToString());
        File.WriteAllText(Path.Combine(directory, "report.md"), report.ToString());
    }

    private static void Quote(StringBuilder report, string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
            return;
        // Treat founder comments as text even if they contain Markdown or HTML.
        foreach (var line in text.Replace("\r\n", "\n").Replace('\r', '\n').Split('\n'))
        {
            report.Append("> ");
            foreach (var character in line)
            {
                if (char.IsAscii(character) && (char.IsPunctuation(character) || char.IsSymbol(character))) report.Append('\\');
                report.Append(character);
            }
            report.AppendLine();
        }
        report.AppendLine();
    }

    private static Dictionary<string, int> Counts<T>(IEnumerable<T?> choices) where T : struct, Enum =>
        choices.GroupBy(choice => choice?.ToString() ?? "missing").ToDictionary(g => g.Key, g => g.Count());

    private static string Describe(Dictionary<string, int> values) =>
        string.Join(", ", values.OrderBy(p => p.Key, StringComparer.Ordinal).Select(p => $"{p.Key} {p.Value}"));
}
