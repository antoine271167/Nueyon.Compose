bool blank = "  ".IsBlank;
string text = " hello ".Trimmed();

if(!blank || text!="hello") throw new Exception("unexpected extension result"); Console.WriteLine("PASS");
public static class TextExtensions
{
    extension(string value)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(value);
        public string Trimmed() => value.Trim();
    }
}

