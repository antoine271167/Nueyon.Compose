using System.Security.Cryptography;

namespace Nueyon.Compose.Experiment35;

public sealed class EvaluationStore(FrozenBenchmark benchmark, string directory)
{
    private readonly object gate = new();

    public Evaluation Create()
    {
        var seed = Convert.ToHexStringLower(RandomNumberGenerator.GetBytes(32));
        var (topics, pairs) = Assign(benchmark.Dataset, seed);
        var now = DateTimeOffset.UtcNow;
        return new Evaluation(FrozenBenchmark.ExperimentId, benchmark.Dataset.Version, benchmark.Manifest.DatasetHash,
            Guid.NewGuid(), seed, topics, pairs, 1, 0, [], [], now, now, null, null, 0);
    }

    // Sort by seeded cryptographic rank for a portable deterministic permutation.
    public static (string[] Topics, Assignment[] Pairs) Assign(Dataset dataset, string seed)
    {
        string Rank(string scope, string id) => BenchmarkFiles.Digest($"{seed}/{scope}/{id}");
        var topics = dataset.Topics.Select(t => t.Id).OrderBy(id => Rank("news", id), StringComparer.Ordinal).ToArray();
        var pairs = dataset.Pairs.OrderBy(p => Rank("pairs", p.TopicId), StringComparer.Ordinal).Select(p =>
        {
            var ids = p.Articles.Select(a => a.Id).OrderBy(id => Rank($"side/{p.TopicId}", id), StringComparer.Ordinal).ToArray();
            return new Assignment(p.TopicId, ids[0], ids[1]);
        }).ToArray();
        return (topics, pairs);
    }

    public void Validate(Evaluation state)
    {
        if (state.ExperimentId != FrozenBenchmark.ExperimentId || state.DatasetVersion != benchmark.Dataset.Version ||
            state.DatasetHash != benchmark.Manifest.DatasetHash)
            throw new InvalidDataException("This file belongs to a different experiment or dataset version.");
        if (state.Seed is not { Length: 64 } || state.Seed.Any(c => !char.IsAsciiHexDigitLower(c)))
            throw new InvalidDataException("The randomization seed is invalid.");
        var (topics, pairs) = Assign(benchmark.Dataset, state.Seed);
        if (state.TopicOrder is null || state.PairOrder is null || !topics.SequenceEqual(state.TopicOrder) ||
            !pairs.SequenceEqual(state.PairOrder))
            throw new InvalidDataException("The topic order or X/Y assignments do not match the seed.");
        if (state.News is null || state.Publications is null ||
            state.News.Any(e => !topics.Contains(e.Key) || e.Value is null || !Valid(e.Value)) ||
            state.Publications.Any(e => !pairs.Any(p => p.TopicId == e.Key) || e.Value is null || !Valid(e.Value)))
            throw new InvalidDataException("A response ID, rating, choice, or comment is invalid.");
        if (state.EvaluationId == Guid.Empty || state.Revision < 0 || state.Revision == long.MaxValue ||
            state.Created == default || state.Updated < state.Created ||
            state.NewsSubmitted < state.Created || state.NewsSubmitted > state.Updated ||
            state.Finalized < state.NewsSubmitted || state.Finalized > state.Updated ||
            state.Round is < 1 or > 2 || state.Position < 0 ||
            state.Position >= (state.Round == 1 ? topics.Length : pairs.Length) ||
            (state.NewsSubmitted is null && (state.Round == 2 || state.Publications.Count > 0 || state.Finalized is not null)) ||
            (state.Finalized is not null && state.Publications.Count != pairs.Length))
            throw new InvalidDataException("The evaluation status, position or timestamps are invalid.");
    }

    public static bool Valid(NewsAnswer answer) =>
        Rating(answer.Interest) && Choice(answer.Novelty) && Choice(answer.Click) && Comment(answer.Comment);
    public static bool Valid(PairAnswer answer) =>
        Rating(answer.InterestX) && Rating(answer.InterestY) && Choice(answer.Preference) &&
        Choice(answer.ClickX) && Choice(answer.ClickY) && Comment(answer.Comment);
    private static bool Rating(int? rating) => rating is null or (>= 1 and <= 5);
    private static bool Choice<T>(T? value) where T : struct, Enum => !value.HasValue || Enum.IsDefined(value.Value);
    private static bool Comment(string? comment) => comment is null || comment.Length <= 2000;

    public Guid Start(Evaluation state)
    {
        Validate(state);
        var slot = Guid.NewGuid();
        lock (gate)
            Write(slot, state);
        return slot;
    }

    public Evaluation? Load(Guid slot)
    {
        lock (gate)
        {
            var path = FilePath(slot);
            if (!File.Exists(path))
                return null;
            var state = BenchmarkFiles.Read<Evaluation>(path);
            Validate(state);
            return state;
        }
    }

    public bool Save(Guid slot, Evaluation state)
    {
        Validate(state);
        lock (gate)
        {
            var current = Load(slot);
            if (current is null || current.Finalized is not null || current.Revision + 1 != state.Revision)
                return false;
            Write(slot, state);
            return true;
        }
    }

    private string FilePath(Guid slot) => Path.Combine(directory, $"{slot:N}.json");

    private void Write(Guid slot, Evaluation state)
    {
        Directory.CreateDirectory(directory);
        var path = FilePath(slot);
        var temporary = path + ".tmp";
        try
        {
            File.WriteAllBytes(temporary, BenchmarkFiles.Serialize(state));
            File.Move(temporary, path, overwrite: true);
        }
        finally
        {
            if (File.Exists(temporary))
                File.Delete(temporary);
        }
    }
}
