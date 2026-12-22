# Deel een Aspire AppHost-resourcegraaf in een pull request

Aspire 17 kan de resourcegraaf van een draaiende AppHost als Mermaid-tekst exporteren met `aspire describe --format mermaid`. De geëxporteerde tekst kan worden gebruikt om een compact diagram in een GitHub-pull request op te nemen.

Om het daar weer te geven, plaats je de uitvoer van het commando in een fenced code block met het label `mermaid`. Het commando voegt die omsluiting niet toe; die moet je dus apart toevoegen.

Het diagram toont verbindingen op basis van resourceverwijzingen. Het geeft niet iedere runtime-interactie of netwerkaanroep weer.
