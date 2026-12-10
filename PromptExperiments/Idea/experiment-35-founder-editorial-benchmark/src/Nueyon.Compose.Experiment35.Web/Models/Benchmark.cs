using System.Text.Json;

namespace Nueyon.Compose.Experiment35;

public sealed record Topic(string Id, string Title, string Description, DateOnly Published, string Url);
public sealed record Article(string Id, string Body);
public sealed record PublicationPair(string TopicId, Article[] Articles);
public sealed record Dataset(string Version, Topic[] Topics, PublicationPair[] Pairs);
public sealed record Source(string Id, string Title, DateOnly Published, string Url, string File, string Sha256);
public sealed record Selection(string SourceId, bool Paired, string Description);
public sealed record Idea(string Title, string Description, string Audience, string Rationale, string Evidence);
public sealed record Candidate(string Id, string Token, Idea Idea);
public sealed record IdeaSelection(string Id, Candidate? P, Candidate? Q, string[] ValidAlternatives);
public sealed record Run(string Id, string Subject, string Condition, int Rep);
public sealed record RunPlan(Run[] Plan);
public sealed record SourceLock(Dictionary<string, string> Hashes);
public sealed record ComposeResult(string Content);
public sealed record ResearchInput(ResearchSource Input, SelectedIdea SelectedIdea);
public sealed record ResearchSource(string Content);
public sealed record SelectedIdea(Idea Idea);
public sealed record Alternatives(Idea[] Candidates);
public sealed record ValidationTrace(string Status);
public sealed record Adjudication(string Verdict);
public sealed record ArticleKey(string ArticleId, Run Run, Candidate Candidate, string ComposePath,
    string ResearchPath, string IdeaPath, string DiscoveryReviewPath, double? Discovery, int? Curiosity,
    JsonElement DiscoveryReview);
public sealed record NewsReview(string ReviewPath, string Category, double? Weighted, string Rationale);
public sealed record PairReview(string ReviewPath, string Choice, string Reason);
public sealed record TopicKey(string TopicId, Source Source, string Reason, NewsReview[] NewsReviews,
    ArticleKey[] Articles, PairReview[] PairReviews);
public sealed record AnswerKey(string DatasetHash, TopicKey[] Topics);
public sealed record Manifest(string DatasetHash, string AnswerKeyHash, int Topics, int Pairs,
    string[] InvalidRuns, string[] MaterialErrorRuns);

public sealed record Assignment(string TopicId, string X, string Y);
public enum Novelty { Yes, Partly, No }
public enum Click { Yes, Maybe, No }
public enum Preference { X, Y, Neither, EquallyInteresting }
public sealed record NewsAnswer(int? Interest, Novelty? Novelty, Click? Click, string? Comment);
public sealed record PairAnswer(Preference? Preference, int? InterestX, int? InterestY,
    Click? ClickX, Click? ClickY, string? Comment);

public sealed record Evaluation(string ExperimentId, string DatasetVersion, string DatasetHash, Guid EvaluationId,
    string Seed, string[] TopicOrder, Assignment[] PairOrder, int Round, int Position,
    Dictionary<string, NewsAnswer> News, Dictionary<string, PairAnswer> Publications,
    DateTimeOffset Created, DateTimeOffset Updated, DateTimeOffset? NewsSubmitted, DateTimeOffset? Finalized,
    long Revision);
