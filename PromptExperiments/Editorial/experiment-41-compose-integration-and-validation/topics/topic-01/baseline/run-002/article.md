# `IDecisionClient`: getypeerde antwoorden op afgebakende vragen

`IDecisionClient` is een experimentele .NET-abstractie om een model van een aanbieder aan te roepen. Het is geen model op zichzelf en ook geen algemene chatinterface. De API laat een applicatie vragen stellen waarvan de mogelijke antwoorden vooraf zijn vastgelegd, en ontvangt daarop getypeerde reacties.

De toegestane antwoorden kunnen bijvoorbeeld bestaan uit een keuze tussen twee opties, een meerkeuzeoptie of een geordende schaal. Het model kan voor mogelijke antwoorden ook waarschijnlijkheden teruggeven. Die zijn op zichzelf geen bewijs dat een antwoord juist is of dat de waarschijnlijkheden gekalibreerd zijn.

`IDecisionClient` neemt niet zelfstandig beslissingen namens de applicatie. Als de applicatie antwoorden automatisch wil afhandelen of wil doorverwijzen, bepaalt zij zelf de daarvoor gebruikte drempels. Voor open teksten schrijven en samenvatten maakt Microsoft onderscheid met deze afgebakende vragen: dat soort taken hoort bij chatmodellen.

De API is experimenteel en kan nog van vorm veranderen.