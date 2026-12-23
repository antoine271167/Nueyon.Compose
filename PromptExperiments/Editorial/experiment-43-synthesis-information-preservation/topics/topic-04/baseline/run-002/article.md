# C# 14 geeft extensies een nieuwe vorm

**Een extension method met `this` in de eerste parameter is vertrouwd terrein voor C#-ontwikkelaars. In C# 14 komt daar een tweede manier bij: extension blocks. Daarmee kun je methods én properties voor een bestaand type bij elkaar zetten, zonder de oorspronkelijke type-declaratie aan te passen.**

Stel: je hebt een paar handige uitbreidingen voor `string`. De ene is een property met de naam `IsBlank`, de andere een method `Trimmed()`. In gebruik kun je dan denken aan `message.IsBlank` en `message.Trimmed()`. Het interessante zit niet alleen in die namen, maar ook in de manier waarop je ze declareert.

## Van één method naar een blok

De klassieke extension method is een static method waarvan de eerste parameter met `this` is gemarkeerd. Die parameter geeft aan voor welk type de uitbreiding bedoeld is. Die vertrouwde vorm blijft bestaan.

Met een extension block kun je in plaats daarvan een groep extensies voor een bestaand type declareren. In het stringvoorbeeld staan `IsBlank` en `Trimmed()` samen in zo’n blok. Een property en een method kunnen zo dus naast elkaar bij dezelfde type-extensie horen. Je hoeft daarvoor de definitie van `string` zelf niet te veranderen.

Dat is herkenbaar werk voor .NET-teams: je wilt gedrag aanbieden bij een type, bijvoorbeeld voor gebruik in applicatiecode, maar het bestaande type blijft zoals het is. Extension blocks geven daarvoor een extra declaratievorm, waarin verschillende soorten extensies samen kunnen staan.

## Geen verplichte overstap

Belangrijk: extension blocks vervangen de bestaande extension-method-syntax niet. C# 14 biedt beide vormen. De klassieke method met een `this`-parameter blijft dus gewoon onderdeel van het verhaal; een blok is een aanvullende manier om extensies te schrijven.

Voor mij is dat de kern om mee te nemen: niet “alles moet voortaan anders”, maar “er is nu een vorm die methods en properties voor een type kan groeperen”. Wil je ermee kennismaken, kijk dan eens hoe het stringvoorbeeld met `IsBlank` en `Trimmed()` eruitziet als extension block, en vergelijk dat met een gewone extension method. Dat is een kleine, concrete manier om de nieuwe vorm te begrijpen — zonder meteen een bestaand patroon overboord te zetten.