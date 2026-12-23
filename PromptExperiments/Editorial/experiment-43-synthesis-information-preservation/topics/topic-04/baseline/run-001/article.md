# C# 14 geeft extension methods een nieuwe vorm

**Gebruik je in C# al extension methods? Dan herken je het idee meteen: je voegt functionaliteit toe aan een bestaand type zonder de oorspronkelijke declaratie ervan aan te passen. C# 14 breidt uit hoe je die extensies kunt declareren. De vertrouwde methodevorm blijft gewoon beschikbaar; nieuw is dat je ook extension blocks kunt gebruiken.**

De klassieke vorm ken je waarschijnlijk: een methode met een eerste parameter die is gemarkeerd met `this`. Die parameter geeft aan voor welk bestaand type de methode als extensie is bedoeld. Zo’n methode voelt daardoor aan als een uitbreiding van dat type, zonder dat je de type-declaratie zelf hoeft te wijzigen.

C# 14 voegt daar een andere manier van declareren aan toe: een extension block. In zo’n block kun je methods en properties voor een bestaand type bij elkaar zetten. Denk bijvoorbeeld aan een hypothetische set aanvullende functionaliteit rond een type dat je gebruikt, maar waarvan je de oorspronkelijke definitie niet wilt of kunt aanpassen. Met een extension block kun je de bijbehorende methods en properties in één block declareren.

Dat is de kern van de nieuwe mogelijkheid: extensies hoeven niet alleen als losse extension methods met een `this`-parameter te worden gedeclareerd. Er is nu ook een blockvorm die methods en properties voor een bestaand type kan bevatten. De uitbreiding zit dus in de declaratiesyntax, niet in een vervanging van de bekende aanpak.

Voor .NET- en Azure-projecten is dat relevant zodra je extensies tegenkomt in je eigen code of libraries: C# 14 biedt een extra vorm om ze te schrijven. Dat is een goede aanleiding om de nieuwe syntax eens te bekijken en te zien hoe extension blocks methods en properties groeperen. Verwacht daarbij geen verplichting om bestaande extension methods om te zetten: de conventionele vorm blijft beschikbaar.

Kortom: C# 14 geeft extensies een extra jas, maar hangt de vertrouwde jas niet aan de kapstok. Lees je in over extension blocks als je wilt weten hoe die nieuwe declaratievorm in jouw code past.