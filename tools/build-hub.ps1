# CarmenHub: regenerates js/data/hub.js (Stories.HUB) from Desktop\CarmenHub\stories.json.
# Usage: powershell -ExecutionPolicy Bypass -File tools\build-hub.ps1
param([string]$Src = "$env:USERPROFILE\Desktop\CarmenHub\stories.json", [string]$Dst = "$PSScriptRoot\..\js\data\hub.js")
$enc = New-Object System.Text.UTF8Encoding($false)
$old = [IO.File]::ReadAllText($Dst, $enc)
$evSet = @{}
foreach ($m in [regex]::Matches($old, "ev: \[(.*?)\]")) { foreach ($v in [regex]::Matches($m.Groups[1].Value, "'([^']+)'")) { $evSet[$v.Groups[1].Value] = 1 } }
$tagMap = [ordered]@{ koala = '🐨 Koala'; ritim = '💓 Ritim'; dans = '💃 Dans'; kilit = '🔒 Kilitli kollar'; islak = '🌊 Islak'; battaniye = '🛌 Battaniye'; sallanma = '🪑 Sallanma'; arkadan = '🍑 Arkadan'; surtunme = '🔥 Sürtünme'; grup = '👯 İkili'; tekrar = '🔁 İçeride tekrar'; tasma = '💦 Taşma' }
$byLabel = @{}; foreach ($k in $tagMap.Keys) { $byLabel[($tagMap[$k] -replace '^\S+\s', '')] = $k }
function Get-Slug($s) {
  $t = $s.ToLower().Replace('ı','i').Replace('ğ','g').Replace('ü','u').Replace('ş','s').Replace('ö','o').Replace('ç','c').Replace('â','a').Replace('İ','i').Replace('i̇','i')
  return ($t -replace '[^a-z0-9]+', '-').Trim('-')
}
function Format-Js($s) { return '`' + $s.Replace('\', '\\').Replace('`', '\`').Replace('${', '\${') + '`' }
function Format-Q($s) { return "'" + $s.Replace('\', '\\').Replace("'", "\'") + "'" }
$j = [IO.File]::ReadAllText($Src, $enc) | ConvertFrom-Json
$out = New-Object System.Collections.Generic.List[string]
foreach ($s in $j.stories) {
  $sp = $s.title.IndexOf(' ')
  $ic = $s.title.Substring(0, $sp); $t = $s.title.Substring($sp + 1)
  $parts = $s.text -split "\n\n— — —\n\n", 2
  $head = $parts[0]; $nl = $head.IndexOf("`n")
  $who = $head.Substring(0, $nl) -replace '^👩\s*', ''
  $intro = $head.Substring($nl + 1)
  # CarmenHub "📷{...}" fotoğraf satırları: yeni kare → okunur cümle, profil karesine atıf → atlanır
  $p = @($parts[1] -split "\n\n" | ForEach-Object {
    if ($_ -match '^📷\{(?:@\S+\s+)?[^}|]*\|([^}|]*)\|?([^}|]*)') { ('📱 Bir fotoğraf geliyor: ' + [char]0x201C + $matches[1].Trim() + [char]0x201D + ' ' + $matches[2].Trim()).Trim() }
    elseif ($_ -notmatch '^📷\{') { $_ }
  })
  $ev = @(); $tg = @()
  foreach ($x in $s.tags) {
    if ($evSet.ContainsKey($x)) { $ev += $x; continue }
    if ($byLabel.ContainsKey($x)) { $tg += $byLabel[$x]; continue }
    $k = Get-Slug $x
    if (-not $tagMap.Contains($k)) { $tagMap[$k] = '🏷️ ' + $x; $byLabel[$x] = $k }
    $tg += $k
  }
  $id = $s.id -replace '^carmen-', ''
  $b = "    {`n      id: $(Format-Q $id), ic: $(Format-Q $ic), t: $(Format-Q $t), cat: $(Format-Q $s.category), who: $(Format-Q $who), intro: $(Format-Js $intro), sub: $(Format-Q $s.summary),`n"
  $b += "      ev: [$((@($ev | % { Format-Q $_ })) -join ', ')], tags: [$((@($tg | % { Format-Q $_ })) -join ', ')],`n      p: [`n"
  $b += ((@($p | % { '        ' + (Format-Js $_) })) -join ",`n") + "`n      ]`n    }"
  $out.Add($b)
}
$hdr = @"
/* 📚 CarmenHub (#/hub): sarılma (Hugging), sürtme/okşama ve olay temalı yetişkin hikayeleri; birinci ağızdan ("ben"). Sadece Türkçe.
 * Kaynak: Desktop\CarmenHub\stories.json (bu dosya ondan üretilir, iki taraf aynı kalsın).
 * Dil DeepHugging (deephug.js) terimleriyle: atım atım boşalma, zonklama, fışkırma, sımsıkı sarılıp boşalma, boşaldıkça sarılma.
 * stories: [{ id, ic, t, cat (CarmenHub kategorisi, liste: Desktop\CarmenHub\YAZIM-KURALLARI.md), who ("Ad, yaş · ilişki"), intro (kadın karakter(ler)in erotik tanıtımı, hikayeden önce), sub, ev: [olay başlıkları, system.js ile aynı], tags, p: [paragraf] }]
 * Bütün karakterler yetişkin; her şey kurgusal ve rızaya dayalı. */
window.Stories = window.Stories || {};
Stories.HUB = {
"@
$tags = '  tags: { ' + ((@($tagMap.Keys | % { "$(Format-Q $_): $(Format-Q $tagMap[$_])" })) -join ', ') + ' },'
$res = $hdr + "`n" + $tags + "`n  stories: [`n" + ($out -join ",`n") + "`n  ]`n};`n"
[IO.File]::WriteAllText($Dst, $res, $enc)
"stories: $($out.Count) tags: $($tagMap.Count)"
