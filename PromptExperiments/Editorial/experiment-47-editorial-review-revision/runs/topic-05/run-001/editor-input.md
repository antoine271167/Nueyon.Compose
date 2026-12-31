## Editorial profile
# Editorial profile: Dutch technology-discovery articles

For .NET, C# and Azure developers and DevOps engineers, with or without AI experience. Aim at a broadly medior comprehension level without explicitly labeling readers. Respect their existing expertise.

- Share an interesting discovery as a colleague: what can I use this for, why is it worth my time, what can I try? Quick wins are valuable; evidenced future relevance can also justify attention.
- Use an accessible benefit-driven title, bold opening and a blank line after it. Make the practical payoff clear immediately. Develop the article naturally through the relevant mechanism and familiar work example. Keep the article substantial enough to be useful and roughly two to three minutes to read.
- Personal, natural Dutch from a developer's perspective, occasionally light or humorous where appropriate. Source-informed personal opinion is welcome; never fabricate hands-on experience. Familiar English technical terms are often clearer than awkward literal translations. Prefer ordinary wording to artificial abstractions, nominalizations and forced metaphors.
- Make the example specific and grounded in available evidence; explain interacting components at a useful level. Include meaningful code when supported; avoid unnecessary implementation detail and unexplained placeholders. Do not recover missing evidence from outside the Narrative.
- Make each paragraph earn its place. Do not restate obvious truths, add defensive caveats to correctly scoped claims, repeat formulaic contrasts, force a cliffhanger, or use an em dash in article prose. Preserve material limitations, uncertainty, prerequisites and risk. Keep the second half and ending as conversational and informative as the opening.
- Link original available sources directly near the relevant claims, API or examples. Never fabricate URLs; avoid redundant source announcements or a disconnected end-only list.
- End where the discovery naturally leads, with a specific idea for trying it or reading further if useful. No generic summary or artificial contrast.
- Preserve factual integrity: no unsupported claims of performance, productivity, accuracy or reliability; distinguish editorial judgment from fact and illustrative examples from observations.

## Historical calibration
# Historical editorial calibration (frozen before calls)
Examples selected from the E46 historical-evidence snapshot, not E46 target-article feedback. Historical topics overlap with the target topics; this is not an unseen-topic test.

| Historical source | Original excerpt or preference | Participant correction/preference | Editorial principle |
|---|---|---|---|
| E35 interview E01–02 | Technology showcases | "wat het is en waarom ik die technologie zou moeten toepasasen"; "Quick wins bij minimale effort" | Explain practical value like a colleague, with enough technical substance, not documentation-level detail. |
| E42 topic 01 | "afgebakende vraag"; "antwoordruimte" | "gesloten vraag"; "mogelijke antwoorden" | Use natural Dutch developer terminology; preserve actual technical distinctions. |
| E43 topic 02 | "een stap is ... bescheiden" | "een stap is klein" | Prefer everyday language over unnatural abstractions. |
| E44 topic 04 | "een uitbreiding die je toch al wilde groeperen" | "extension" | Familiar English is fine in technical Dutch. |
| E44 topic 04 | "Het voorbeeld laat de syntaxis zien, niet een complete oplossing voor alle stringgevallen." | "weer een voorbeeld van een open deur, iedere ontwikkelaar snapt dit." | Omit self-evident limits when affirmative statements are already correctly scoped. Keep material prerequisites. |
| E43 topic 02 | "Dat is een mogelijkheid om informatie mee te geven, geen belofte dat de review daardoor sneller of beter wordt." | "Onnodig voorbehoud" | Avoid denying an unclaimed result. |
| E44 topic 04 | "Niet omdat je bestaande aanpak ineens anders moet, maar omdat je nu nog een vorm hebt om je extensions uit te drukken." | "Die laatste regel ruineert het artikel, zo overduidelijk AI." | Finish naturally; avoid formulaic contrast when it gives no useful information. |
| E44 topic 03 | "zonder eerst de projectadministratie uit te nodigen" | "gekke tekst, wie nodigt er nou een projectadministratie uit." | Avoid forced metaphors. |
| E44 topic 03 | "concrete ingang"; "een bescheiden ontdekking" | "handige manier"; "kleine feature" | Prefer concrete, ordinary expressions especially at the end. |
| E44 topic 03 | Article 2 as a whole | "de schrijfstijl levendiger en menselijker is"; "het artikel in het begin veter is dan aan het eind" | Preserve lively voice, keep quality through the conclusion; edit weak passages rather than flattening the article. |
| E36 approved topic 03 reference | "Een JSON-bestand leesbaar maken, een export even controleren of een eenmalige tool schrijven: het zijn bekende klusjes" | Approved reference article | Familiar situations and concrete useful examples establish relevance; use source-supported detail. |
| E36 approved topic 02 reference | "Start je AppHost en voer dit commando uit" followed by command and source link | Approved reference article | Keep meaningful prerequisites and concrete commands; source links next to explanation. |
| E43 general and E44 general | Missing or end-only references | "Ik zou bij alle artikelen wat meer bronverwijzingen willen zien ... dicht bij het onderwerp in de tekst." | Cite relevant available sources near claims, not just a list. |
| E43 topic 04 | Bold introduction | "na de inleiding een regel witruimte" | Preserve bold introduction and following blank line. |

## Frozen Compose input JSON
{
  "narrative": {
    "content": "### Selected Story\n\nShow how .NET tests can exercise provider-controlled timers and delays without waiting for real time: production code uses an injected `TimeProvider`, and tests advance a `FakeTimeProvider` to trigger the relevant behavior. The periodic-counter example makes the mechanism concrete; the reader should understand that fake time controls only operations using the injected provider.\n\n### Story Progression\n\n- **Context:** Time-based tests can involve timers or delays, and the documented technique uses an injected `TimeProvider` so those operations can be controlled through a fake provider.\n- **Development:** In the periodic-counter example, advancing fake time by ten seconds changes the count from zero to one; advancing another twenty seconds changes it to three. A delay test uses the same idea: verify the task is incomplete, advance simulated time, then await it.\n- **Endpoint:** The central point is that tests can trigger relevant timer and delay behavior by advancing fake time rather than waiting in real time, when those operations use the injected provider.\n\n### Supporting Material\n\n- `TimeProvider` is included in .NET 8 and later; earlier supported frameworks can use `Microsoft.Bcl.TimeProvider`. The testing package `Microsoft.Extensions.TimeProvider.Testing` provides `FakeTimeProvider`. Relevant production clock or timer operations must use the injected provider for fake time to control them. Sources: [TimeProvider overview](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview); [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).\n- In the documented periodic-counter example, the counter receives a `TimeProvider` and creates its timer through `timeProvider.CreateTimer`. Advancing fake time by ten seconds changes the count from zero to one; advancing another twenty seconds changes it to three. Source: [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).\n\n  Illustrative fragment adapted from that example, assuming its described `PeriodicCounter` and xUnit. `Stop()` is an adapted cleanup call, not a documented API name:\n  ```csharp\n  var clock = new FakeTimeProvider();\n  var counter = new PeriodicCounter(clock);\n  counter.Start(TimeSpan.FromSeconds(10));\n  Assert.Equal(0, counter.Count);\n  clock.Advance(TimeSpan.FromSeconds(10));\n  Assert.Equal(1, counter.Count);\n  clock.Advance(TimeSpan.FromSeconds(20));\n  Assert.Equal(3, counter.Count);\n  counter.Stop();\n  ```\n- For delayed work, the documentation uses `await Task.Delay(delay, timeProvider)`. Its test verifies that the task is incomplete, advances simulated time, and then awaits it; the example tests a five-minute delay without waiting five real minutes. Source: [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).\n\n### Critical Constraints\n\n- Limit the claim to relevant operations that use the injected `TimeProvider`; do not imply that all time-dependent code becomes deterministic.\n- Do not claim comparative performance benefits or broader outcomes."
  },
  "composition": {
    "format": "Article"
  }
}

## Original article
# Test timers in .NET zonder op de klok te wachten

**Een timer of lange delay testen hoeft geen echte tijd te kosten. Met `TimeProvider` in je productiecode en `FakeTimeProvider` in je tests kun je de klok vooruitzetten en controleren wat er dan gebeurt.**

Een test die afhankelijk is van tijd kan anders betekenen dat je daadwerkelijk op een timer wacht. De aanpak is om de klok niet rechtstreeks vanuit je code te gebruiken, maar een `TimeProvider` te injecteren. `TimeProvider` zit in .NET 8 en later; voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. Voor tests biedt `Microsoft.Extensions.TimeProvider.Testing` de `FakeTimeProvider`. De [TimeProvider-documentatie](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) en de uitleg over [testen met FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) beschrijven deze onderdelen.

De belangrijke voorwaarde: de timer of delay die je wilt sturen, moet de geïnjecteerde provider gebruiken. In het periodieke-countervoorbeeld krijgt de counter een `TimeProvider` en maakt die zijn timer aan met `timeProvider.CreateTimer`. Zo kan de test de tijd van die timer simuleren:

```csharp
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);
counter.Start(TimeSpan.FromSeconds(10));

Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
```

De test controleert dus concreet dat de counter na tien gesimuleerde seconden één keer is bijgewerkt en na nog eens twintig seconden drie keer in totaal. Je hoeft daarvoor niet dertig seconden in realtime te wachten. Ruim de timer na afloop op volgens de cleanup van je eigen `PeriodicCounter`-implementatie.

Hetzelfde idee werkt voor vertraagd werk. Gebruik bijvoorbeeld `await Task.Delay(delay, timeProvider)` en controleer eerst dat de taak nog niet klaar is. Daarna zet je de fake klok vooruit en await je de taak. In het gedocumenteerde voorbeeld wordt zo een delay van vijf minuten getest zonder vijf minuten echt af te wachten. Zie de [delay-test in de documentatie](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) voor de volledige opzet.

Dit is vooral handig wanneer je gedrag rond periodieke timers of uitgestelde acties wilt testen zonder de test aan echte wachttijd te binden. Het maakt niet automatisch alle tijdsafhankelijke code stuurbaar: alleen bewerkingen die de geïnjecteerde `TimeProvider` gebruiken, reageren op de fake klok. Loop bij een timer- of delaytest dus eerst na welke provider de productiecode daadwerkelijk gebruikt.