$ErrorActionPreference = 'Stop'
$topic = $PSScriptRoot
$captures = @(Get-ChildItem -LiteralPath (Join-Path $topic 'pipeline/captures') -Directory)
if ($captures.Count -ne 1) { throw 'Expected one captured workflow' }
$capture = $captures[0].FullName
$renderDir = Join-Path $topic 'generation-prompts/rendered-production'
New-Item -ItemType Directory -Path $renderDir -Force | Out-Null
foreach ($stage in @('idea','research','synthesis','narrative','compose')) {
    $j = Get-Content -LiteralPath (Join-Path $capture ($stage + '.json')) -Raw | ConvertFrom-Json
    $vars = @{}
    switch ($stage) {
        'idea' { $vars.SourceContent = $j.content }
        'research' { $vars.SourceContent = $j.input.content; $idea = $j.selectedIdea.idea }
        'synthesis' { $idea = $j.selectedIdea; $vars.ResearchContent = $j.research.content }
        'narrative' { $idea = $j.selectedIdea; $vars.SynthesisContent = $j.synthesis.content }
        'compose' { $vars.NarrativeContent = $j.narrative.content; $vars.Format = $j.composition.format }
    }
    if ($stage -in @('research','synthesis','narrative')) {
        foreach ($field in @('Title','Description','Audience','Rationale','Evidence')) { $vars['Idea' + $field] = [string]$idea.$field }
    }
    $folder = (Get-Culture).TextInfo.ToTitleCase($stage)
    $file = $folder + '.user.prompt.md'
    if ($stage -eq 'compose') { $file = 'Compose.linkedin.user.prompt.md' }
    $template = [IO.File]::ReadAllText((Join-Path $topic ('generation-prompts/production/' + $folder + '/' + $file)))
    $rendered = [regex]::Replace($template,'\{\{([A-Za-z][A-Za-z0-9]*)\}\}',[Text.RegularExpressions.MatchEvaluator]{param($m)
        if (-not $vars.ContainsKey($m.Groups[1].Value)) { throw 'Missing token' }
        return [string]$vars[$m.Groups[1].Value]
    })
    [IO.File]::WriteAllText((Join-Path $renderDir ($stage + '-user.md')),$rendered,[Text.UTF8Encoding]::new($false))
}
$article = Get-Content -LiteralPath (Join-Path $topic 'pipeline/compose-article-input.json') -Raw | ConvertFrom-Json
$template = [IO.File]::ReadAllText((Join-Path $topic 'generation-prompts/production/Compose/Compose.article.user.prompt.md'))
$template = $template.Replace('{{Format}}','Article').Replace('{{NarrativeContent}}',$article.narrative.content)
[IO.File]::WriteAllText((Join-Path $renderDir 'compose-article-user.md'),$template,[Text.UTF8Encoding]::new($false))
$research = Get-Content -LiteralPath (Join-Path $capture 'research.json') -Raw | ConvertFrom-Json
$research.selectedIdea.idea | ConvertTo-Json -Depth 10 | Set-Content -LiteralPath (Join-Path $topic 'pipeline/selected-idea.json') -Encoding utf8
$narrative = Get-Content -LiteralPath (Join-Path $capture 'narrative.json') -Raw | ConvertFrom-Json
[IO.File]::WriteAllText((Join-Path $topic 'pipeline/synthesis-output.md'),$narrative.synthesis.content,[Text.UTF8Encoding]::new($false))
[IO.File]::WriteAllText((Join-Path $topic 'pipeline/narrative-output.md'),$article.narrative.content,[Text.UTF8Encoding]::new($false))
$stdout = [IO.File]::ReadAllText((Join-Path $topic 'pipeline/workflow.stdout.log'))
foreach ($section in @(@{name='Research';next='Synthesis';file='research-output.md'},@{name='Compose';next=$null;file='original-linkedin-output.md'})) {
    $pattern = '(?s)(?:^|\r?\n)' + $section.name + '\r?\n-+\r?\n\s*' + '(.*?)'
    if ($section.next) { $pattern += '\r?\n' + $section.next + '\r?\n-+' } else { $pattern += '\s*$' }
    $match = [regex]::Match($stdout,$pattern)
    if (-not $match.Success) { throw 'Could not extract displayed stage output' }
    [IO.File]::WriteAllText((Join-Path $topic ('pipeline/' + $section.file)),$match.Groups[1].Value,[Text.UTF8Encoding]::new($false))
}
Write-Output 'Captured available stage outputs and rendered production prompts; unavailable alternatives/retries/provider telemetry remain explicitly unrecorded.'
