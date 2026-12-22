# IDecisionClient: getypeerde vragen met vastgelegde antwoorden

IDecisionClient is een getypeerde .NET-abstractie om een model afgebakende vragen te stellen. Het is een gedeelde interface voor aanroepen naar het model van een provider, geen model op zichzelf. De typen beschrijven de vraag en ontvangen een getypeerd antwoord, terwijl implementaties de interface aan een provider koppelen.

De interface is ontworpen voor vragen met vooraf vastgelegde antwoordruimten, zoals binaire keuzes, meerdere opties of geordende schalen. In deze opzet vertegenwoordigen de getypeerde definities de vraag en vertegenwoordigt het getypeerde antwoord het resultaat.

Dat gebruik verschilt van vrij schrijven of samenvatten, waarvoor Microsoft naar chatmodellen verwijst. Een applicatie kan beide soorten taken combineren: afgebakende vragen via de decision-interface en open generatie via chatmodellen.
