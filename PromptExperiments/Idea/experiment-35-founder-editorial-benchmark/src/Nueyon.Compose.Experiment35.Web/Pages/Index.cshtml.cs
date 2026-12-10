using System.ComponentModel.DataAnnotations;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Nueyon.Compose.Experiment35.Pages;

[RequestSizeLimit(160_000)]
public sealed class IndexModel(FrozenBenchmark benchmark, EvaluationStore store) : PageModel
{
    private const string Cookie = "founder-editorial-35-v1";
    public Evaluation? State { get; private set; }
    public Topic? Topic { get; private set; }
    public Article? X { get; private set; }
    public Article? Y { get; private set; }
    public int TopicCount => benchmark.Dataset.Topics.Length;
    public int PairCount => benchmark.Dataset.Pairs.Length;
    public int Count => State?.Round == 2 ? PairCount : TopicCount;
    public string? Error { get; private set; }
    [BindProperty] public int? Interest { get; set; }
    [BindProperty] public Novelty? Novelty { get; set; }
    [BindProperty] public Click? Click { get; set; }
    [BindProperty] public Preference? Preference { get; set; }
    [BindProperty] public int? InterestX { get; set; }
    [BindProperty] public int? InterestY { get; set; }
    [BindProperty] public Click? ClickX { get; set; }
    [BindProperty] public Click? ClickY { get; set; }
    [BindProperty, StringLength(2000)] public string? Comment { get; set; }
    [BindProperty] public long Revision { get; set; }

    private Guid Slot() => Guid.TryParseExact(Request.Cookies[Cookie], "N", out var slot) ? slot : Guid.Empty;

    public void OnGet() => Load();

    public IActionResult OnPostStart()
    {
        if (store.Load(Slot()) is null)
            Resume(store.Start(store.Create()));
        return RedirectToPage();
    }

    public IActionResult OnGetExport()
    {
        var state = store.Load(Slot());
        if (state is null)
            return NotFound();
        var type = state.Finalized is null ? "progress" : "results";
        return File(BenchmarkFiles.Serialize(state), "application/json", $"founder35-{type}-{state.EvaluationId:N}.json");
    }

    public async Task<IActionResult> OnPostImportAsync(IFormFile? export, bool replace)
    {
        Load();
        if (State is not null && !replace)
            return ProblemPage("Confirm that the imported file should replace the evaluation open in this browser.");
        if (export is null || export.Length is < 1 or > 128_000)
            return ProblemPage("Choose an evaluation JSON file up to 128 KB.");
        try
        {
            await using var stream = export.OpenReadStream();
            var state = await JsonSerializer.DeserializeAsync<Evaluation>(stream, BenchmarkFiles.Json);
            if (state is null)
                return ProblemPage("The file contains no evaluation.");
            Resume(store.Start(state));
            return RedirectToPage();
        }
        catch (JsonException)
        {
            return ProblemPage("The file is malformed or its response structure is incompatible.");
        }
        catch (InvalidDataException exception)
        {
            return ProblemPage(exception.Message);
        }
    }

    public IActionResult OnPostSave(string move)
    {
        var state = store.Load(Slot());
        if (state is null || state.Finalized is not null)
            return RedirectToPage();
        if (Revision != state.Revision)
            return ProblemPage("A newer version was saved. Review the current answers and try again.");
        var news = new NewsAnswer(Interest, Novelty, Click, Comment);
        var pair = new PairAnswer(Preference, InterestX, InterestY, ClickX, ClickY, Comment);
        if (!ModelState.IsValid || !EvaluationStore.Valid(news) || !EvaluationStore.Valid(pair))
            return ProblemPage("Check the selected answers and keep comments within 2,000 characters.");

        var topicId = state.Round == 1 ? state.TopicOrder[state.Position] : state.PairOrder[state.Position].TopicId;
        if (state.Round == 1)
            state.News[topicId] = news;
        else
            state.Publications[topicId] = pair;

        var now = DateTimeOffset.UtcNow;
        if (now < state.Updated)
            now = state.Updated;
        var last = state.Round == 1 ? TopicCount - 1 : PairCount - 1;
        var updated = state with { Updated = now, Revision = state.Revision + 1 };
        switch (move)
        {
            case "save": break;
            case "previous" when state.Position > 0:
                updated = updated with { Position = state.Position - 1 };
                break;
            case "next" when state.Position < last:
                updated = updated with { Position = state.Position + 1 };
                break;
            case "publications" when state.Round == 1 && (state.Position == last || state.NewsSubmitted is not null):
                updated = updated with { Round = 2, Position = 0, NewsSubmitted = state.NewsSubmitted ?? now };
                break;
            case "news" when state.Round == 2:
                updated = updated with { Round = 1, Position = 0 };
                break;
            case "review" when state.Round == 2 && state.Publications.Count == PairCount:
                return store.Save(Slot(), updated) ? RedirectToPage("/Index", new { review = true }) :
                    ProblemPage("Another tab saved newer answers.");
            default:
                return ProblemPage("That action is unavailable at this position.");
        }

        return store.Save(Slot(), updated) ? RedirectToPage() : ProblemPage("Another tab saved newer answers.");
    }

    public IActionResult OnPostFinalize(bool confirm)
    {
        var state = store.Load(Slot());
        if (state is null || state.Finalized is not null)
            return RedirectToPage();
        if (!confirm || !ModelState.IsValid || Revision != state.Revision || state.NewsSubmitted is null ||
            state.Round != 2 || state.Publications.Count != PairCount)
            return ProblemPage("Review all publication pairs and explicitly confirm finalization.");
        var now = DateTimeOffset.UtcNow;
        if (now < state.Updated)
            now = state.Updated;
        return store.Save(Slot(), state with { Updated = now, Finalized = now, Revision = state.Revision + 1 })
            ? RedirectToPage() : ProblemPage("Another tab saved newer answers.");
    }

    public bool CanReview => State is { Round: 2, Finalized: null } state && state.Publications.Count == PairCount;
    public bool Reviewing => CanReview && Request.Query["review"] == "true";

    private void Load()
    {
        State = store.Load(Slot());
        if (State is not { Finalized: null } state)
            return;
        Revision = state.Revision;
        if (state.Round == 1)
        {
            var id = state.TopicOrder[state.Position];
            Topic = benchmark.Dataset.Topics.Single(t => t.Id == id);
            var answer = state.News.GetValueOrDefault(id);
            (Interest, Novelty, Click, Comment) = (answer?.Interest, answer?.Novelty, answer?.Click, answer?.Comment);
        }
        else
        {
            var assignment = state.PairOrder[state.Position];
            var pair = benchmark.Dataset.Pairs.Single(p => p.TopicId == assignment.TopicId);
            X = pair.Articles.Single(a => a.Id == assignment.X);
            Y = pair.Articles.Single(a => a.Id == assignment.Y);
            var answer = state.Publications.GetValueOrDefault(assignment.TopicId);
            (Preference, InterestX, InterestY, ClickX, ClickY, Comment) =
                (answer?.Preference, answer?.InterestX, answer?.InterestY, answer?.ClickX, answer?.ClickY, answer?.Comment);
        }
    }

    private IActionResult ProblemPage(string error)
    {
        ModelState.Clear();
        Error = error;
        Load();
        return Page();
    }

    // The cookie is a random bearer reference to local state, independent of the exported evaluation ID.
    private void Resume(Guid slot) => Response.Cookies.Append(Cookie, slot.ToString("N"), new CookieOptions
    {
        HttpOnly = true, SameSite = SameSiteMode.Strict, IsEssential = true, MaxAge = TimeSpan.FromDays(365)
    });
}
