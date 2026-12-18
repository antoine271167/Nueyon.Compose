# Waarvoor `IDecisionClient` is ontworpen

`IDecisionClient` is een getypeerde .NET-abstractie om modellen vragen te stellen met antwoorden uit een vooraf gedefinieerde set. Die vragen kunnen binair zijn, meerkeuzevragen zijn of een geordende schaal gebruiken. De API geeft de vraag en het resultaat weer via getypeerde definities en antwoorden.

De interface verbindt aanroepen met het model van een provider; zelf is het geen model of autonome besluitvormer. De rol ervan is beperkt tot vragen met vooraf gedefinieerde antwoorden.

Microsoft maakt onderscheid tussen vragen voor beslissingsmodellen en open taken. Schrijven, samenvatten en uitleggen horen bij chatmodellen, niet bij beslissingsmodellen.