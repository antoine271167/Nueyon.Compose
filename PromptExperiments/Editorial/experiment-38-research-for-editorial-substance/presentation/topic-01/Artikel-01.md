# `IDecisionClient`: een gerichte interface voor afgebakende vragen

`IDecisionClient` is een experimentele .NET-abstractie om het model van een provider vragen te stellen waarvan de antwoorden vooraf zijn vastgelegd. Het is een interface waarmee een applicatie een model aanroept, geen model op zichzelf of een autonome beslisser.

Ontwikkelaars kunnen vragen en getypeerde antwoorden definiëren, waaronder binaire keuzes, meerkeuzeopties en geordende schalen. Aan de mogelijke antwoorden zijn kansen verbonden; die moeten niet worden opgevat als gekalibreerde zekerheid of als bewijs dat een antwoord correct is.

De interface is bedoeld voor afgebakende vragen met vooraf vastgelegde antwoorden. Voor open taken zoals schrijven, samenvatten of uitleggen verwijst Microsoft ontwikkelaars naar chatmodellen.
