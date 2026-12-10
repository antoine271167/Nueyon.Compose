using System.Text;
using System.Text.Encodings.Web;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Html;

namespace Nueyon.Compose.Experiment35;

public static partial class ArticleMarkdown
{
    public static IHtmlContent Render(string markdown)
    {
        var html = new StringBuilder();
        var lines = markdown.Replace("\r\n", "\n").Split('\n');
        var paragraph = new List<string>();
        var code = false;
        string? list = null;
        void EndParagraph()
        {
            if (paragraph.Count == 0) return;
            html.Append("<p>").Append(Inline(string.Join(" ", paragraph))).Append("</p>");
            paragraph.Clear();
        }

        void EndList()
        {
            if (list is null) return;
            html.Append("</").Append(list).Append('>');
            list = null;
        }

        foreach (var line in lines)
        {
            if (line.StartsWith("```", StringComparison.Ordinal))
            {
                EndParagraph();
                EndList();
                html.Append(code ? "</code></pre>" : "<pre><code>");
                code = !code;
                continue;
            }

            if (code)
            {
                html.AppendLine(Encode(line));
                continue;
            }

            var heading = Heading().Match(line);
            var item = ListItem().Match(line);
            if (!item.Success) EndList();
            if (heading.Success)
            {
                EndParagraph();
                var level = Math.Min(6, heading.Groups[1].Length + 2);
                html.Append($"<h{level}>").Append(Inline(heading.Groups[2].Value)).Append($"</h{level}>");
            }
            else if (item.Success)
            {
                EndParagraph();
                var kind = char.IsAsciiDigit(item.Groups[1].Value[0]) ? "ol" : "ul";
                if (kind != list)
                {
                    EndList();
                    list = kind;
                    html.Append('<').Append(kind).Append('>');
                }
                html.Append("<li>").Append(Inline(item.Groups[2].Value)).Append("</li>");
            }
            else if (string.IsNullOrWhiteSpace(line)) EndParagraph();
            else paragraph.Add(line);
        }
        EndParagraph();
        EndList();
        if (code) html.Append("</code></pre>");
        return new HtmlString(html.ToString());
    }

    private static string Encode(string text) => HtmlEncoder.Default.Encode(text);

    private static string Inline(string line)
    {
        var result = new StringBuilder();
        var index = 0;
        foreach (Match match in InlineToken().Matches(line))
        {
            result.Append(Encode(line[index..match.Index]));
            if (match.Groups[1].Success)
                result.Append("<code>").Append(Encode(match.Groups[1].Value)).Append("</code>");
            else if (match.Groups[2].Success)
                result.Append("<strong>").Append(Encode(match.Groups[2].Value)).Append("</strong>");
            else if (match.Groups[3].Success)
                result.Append("<em>").Append(Encode(match.Groups[3].Value)).Append("</em>");
            else if (Uri.TryCreate(match.Groups[5].Value, UriKind.Absolute, out var url) && url.Scheme is "https" or "http")
                result.Append("<a rel=\"noreferrer noopener\" target=\"_blank\" href=\"").Append(Encode(url.AbsoluteUri))
                    .Append("\">").Append(Encode(match.Groups[4].Value)).Append("</a>");
            else
                result.Append(Encode(match.Value));
            index = match.Index + match.Length;
        }
        return result.Append(Encode(line[index..])).ToString();
    }

    [GeneratedRegex(@"^(#{1,6})\s+(.+)$")]
    private static partial Regex Heading();
    [GeneratedRegex(@"^\s*([-*+]|\d+\.)\s+(.+)$")]
    private static partial Regex ListItem();
    [GeneratedRegex(@"`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^\s)]+)\)")]
    private static partial Regex InlineToken();
}
