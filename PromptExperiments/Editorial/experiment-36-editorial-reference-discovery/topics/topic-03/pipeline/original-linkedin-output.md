Met file-based apps kun je een C#-bestand bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand aan te maken.

Dat klinkt misschien als C#-scripts, maar hier slaat dat op de lichte manier van werken. De .NET SDK genereert de projectconfiguratie en compileert de code tot een gewone C#-applicatie.

File-based apps voegen dus geen nieuwe C#-interpreter toe: het projectbestand hoef je niet zelf op te zetten, maar de code wordt nog steeds door de SDK gecompileerd.