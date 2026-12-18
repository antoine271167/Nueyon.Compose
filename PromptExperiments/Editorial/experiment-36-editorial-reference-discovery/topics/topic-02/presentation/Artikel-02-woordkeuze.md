# Een Aspire-resourceoverzicht exporteren naar een pull request

**Aspire 17 kan de resourceoverzicht van een actieve AppHost exporteren als Mermaid-tekst met `aspire describe --format mermaid`. De grafiek geeft resourceverwijzingen weer.**

Het commando geeft Mermaid-tekst terug zonder Markdown-wrapper. Om deze als diagram weer te geven in een GitHub-pull-request, plaats je de tekst in een fenced code block met het label `mermaid`. Met die wrapper kan de geëxporteerde grafiek als diagram worden gedeeld in de pull request.