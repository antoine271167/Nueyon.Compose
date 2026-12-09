$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$groups = [ordered]@{
  dotnet = @(1,3,4,6,7,8)
  visualstudio = @(1,2,3,5,7,8,9)
  'agent-framework' = @(1,2,3,4,5)
  foundry = @(0,1,2,5)
  devops = @(1,3,4)
  'azure-sql' = @(2,3,5)
  'azure-sdk' = @(0,9)
}
$rows = @()
foreach ($group in $groups.GetEnumerator()) {
  $feed = [xml](Invoke-WebRequest -UseBasicParsing "https://devblogs.microsoft.com/$($group.Key)/feed/").Content
  $items = $feed.rss.channel.item
  foreach ($index in $group.Value) {
    $item = $items[$index]
    $url = [string]$item.link
    $id = ($url.TrimEnd('/') -split '/')[-1]
    $body = $item.SelectSingleNode('*[local-name()="encoded"]').InnerText
    if (!$body) { throw "Missing body for $url" }
    $body = $body -replace '(?is)<(script|style|iframe)\b.*?</\1>', ''
    $body = $body -replace '(?is)<a\b[^>]*href="([^"]*)"[^>]*>(.*?)</a>', '$2 [$1]'
    $body = $body -replace '(?i)</(p|li|h[1-6]|pre|tr|div)>|<br\s*/?>', "`n"
    $body = [Net.WebUtility]::HtmlDecode(($body -replace '<[^>]*>', ''))
    $body = (($body -split '\r?\n' | ForEach-Object {$_.Trim()} | Where-Object {$_}) -join "`n")
    $title = [string]$item.title
    $date = ([DateTimeOffset]::Parse([string]$item.pubDate)).ToString('yyyy-MM-dd')
    if ($date -gt '2026-12-09') { throw "Postdates study $url" }
    $status = curl.exe -Ls --max-time 25 -o NUL -w '%{http_code}' $url
    if ($status -ne '200') { throw "HTTP $status for $url" }
    $history = if ($id -like 'give-your-coding*') {'anchor'} elseif (git -C ../../.. grep -l -F $url HEAD -- PromptExperiments/Compose | Select-Object -First 1) {'historical'} else {'unseen-in-Compose-archive-by-exact-URL'}
    $file = "sources/$id.md"
    [IO.Directory]::CreateDirectory((Join-Path $PWD 'sources')) | Out-Null
    [IO.File]::WriteAllText((Join-Path $PWD $file), "# $title`n`nOfficial source: $url`nPublication date (official RSS UTC): $date`n`n$body`n")
    $rows += [ordered]@{ id=$id; title=$title; url=$url; published=$date; domain=$group.Key; history=$history; file=$file; sha256=(Get-FileHash $file).Hash.ToLowerInvariant() }
  }
}
$rows | Export-Csv -Encoding UTF8 -NoTypeInformation dataset-manifest.csv
[IO.File]::WriteAllText((Join-Path $PWD 'inventory.json'), (ConvertTo-Json -InputObject $rows -Depth 6))
