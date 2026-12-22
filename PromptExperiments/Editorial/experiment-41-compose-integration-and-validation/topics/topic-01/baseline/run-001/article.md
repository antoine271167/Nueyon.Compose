## IDecisionClient: een experimentele interface voor afgebakende vragen

`IDecisionClient` is een experimentele .NET-interface waarmee een toepassing een model van een provider vragen kan stellen met vooraf bepaalde antwoorden. Het is zelf geen model en neemt ook niet zelfstandig beslissingen.

Ontwikkelaars kunnen de vragen en antwoorden getypeerd definiëren. Dat kan bijvoorbeeld gaan om een keuze tussen twee opties, een meerkeuzevraag of een geordende schaal. Bij mogelijke antwoorden horen ook kansen. Die zijn niet zonder meer gekalibreerde betrouwbaarheidsmaten en bewijzen niet dat een antwoord juist is. De API is experimenteel; de huidige vorm staat dus niet vast.

De interface is bedoeld voor vragen met een begrensde set vooraf bepaalde antwoorden. Voor open opdrachten, zoals schrijven, samenvatten of uitleg geven, verwijst Microsoft ontwikkelaars naar chatmodellen. `IDecisionClient` is daarmee een gerichte interface voor afgebakende beslissingen, geen chatbot voor algemeen gebruik.