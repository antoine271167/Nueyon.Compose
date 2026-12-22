## Deel de resourcegrafiek van Aspire in een pull request

De resourcegrafiek van een draaiende AppHost in Aspire laat de relaties tussen de resources zien. Met Aspire 17 exporteert de opdracht `aspire describe --format mermaid` die grafiek als Mermaid-tekst.

Die tekst kan worden opgenomen in de beschrijving van een pull request. GitHub geeft de grafiek weer wanneer de tekst in een codeblok met het label `mermaid` staat. Zo biedt de opdracht een manier om een diagram van de resourcegrafiek in een pull request te delen.