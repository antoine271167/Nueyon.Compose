namespace Nueyon.Compose.Experiment35;

public sealed record ChoiceField(string Name, string Label, string? Value, (string Value, string Label)[] Options)
{
    public static ChoiceField Rating(string name, string label, int? value) =>
        new(name, label, value?.ToString(), Enumerable.Range(1, 5).Select(i => (i.ToString(), i.ToString())).ToArray());

    public static ChoiceField Enum<T>(string name, string label, T? value) where T : struct, Enum =>
        new(name, label, value?.ToString(), System.Enum.GetValues<T>().Select(choice =>
        {
            var code = choice.ToString();
            var text = code switch
            {
                "X" => "Publication X", "Y" => "Publication Y",
                "EquallyInteresting" => "Equally interesting", _ => code
            };
            return (code, text);
        }).ToArray());
}
