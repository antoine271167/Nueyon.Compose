# Een Aspire-resourcegrafiek delen als Mermaid-diagram

Aspire 17 kan de resourcegrafiek van een draaiende AppHost exporteren als Mermaid-tekst. De grafiek is gebaseerd op resourceverwijzingen. Met het commando `aspire describe --format mermaid` wordt die grafiek als tekst weergegeven.

De Mermaid-tekst kan in een pull-requestbeschrijving worden geplaatst in een codeblok met het label `mermaid`. GitHub rendert zulke codeblokken als Mermaid-diagrammen. Zo is de geëxporteerde resourcegrafiek op die plek te delen.