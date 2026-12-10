using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Nueyon.Compose.Experiment35;

public static class BenchmarkFiles
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true,
        NewLine = "\n",
        AllowDuplicateProperties = false,
        RespectRequiredConstructorParameters = true,
        UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow,
        Converters = { new JsonStringEnumConverter(allowIntegerValues: false) }
    };

    // Historical records include many fields that the benchmark never reads.
    public static readonly JsonSerializerOptions ArchiveJson = new(JsonSerializerDefaults.Web);
    public static T Read<T>(string path, JsonSerializerOptions? options = null) =>
        JsonSerializer.Deserialize<T>(File.ReadAllBytes(path), options ?? Json)
        ?? throw new InvalidDataException($"Missing data in {Path.GetFileName(path)}.");

    public static string Digest(byte[] bytes) => Convert.ToHexStringLower(SHA256.HashData(bytes));
    public static string Digest(string value) => Digest(Encoding.UTF8.GetBytes(value));
    public static byte[] Serialize<T>(T value) => JsonSerializer.SerializeToUtf8Bytes(value, Json);
}

public sealed class FrozenBenchmark(string root)
{
    public const string ExperimentId = "experiment-35-founder-editorial-benchmark";
    public string Root { get; } = root;
    public Manifest Manifest { get; } = BenchmarkFiles.Read<Manifest>(Path.Combine(root, "Data", "dataset-manifest.json"));
    public Dataset Dataset { get; } = LoadDataset(root);

    private static Dataset LoadDataset(string root)
    {
        var path = Path.Combine(root, "Data", "benchmark.json");
        var manifest = BenchmarkFiles.Read<Manifest>(Path.Combine(root, "Data", "dataset-manifest.json"));
        var bytes = File.ReadAllBytes(path);
        if (BenchmarkFiles.Digest(bytes) != manifest.DatasetHash)
            throw new InvalidDataException("Frozen dataset hash mismatch.");
        var dataset = BenchmarkFiles.Read<Dataset>(path);
        if (dataset.Topics.Length != manifest.Topics || dataset.Pairs.Length != manifest.Pairs ||
            dataset.Topics.Select(t => t.Id).Distinct().Count() != manifest.Topics ||
            dataset.Pairs.Select(p => p.TopicId).Distinct().Count() != manifest.Pairs ||
            dataset.Pairs.Any(p => p.Articles.Length != 2 || !dataset.Topics.Any(t => t.Id == p.TopicId)) ||
            dataset.Pairs.SelectMany(p => p.Articles).Select(a => a.Id).Distinct().Count() != 2 * manifest.Pairs)
            throw new InvalidDataException("Invalid dataset identities or counts.");
        return dataset;
    }
}
