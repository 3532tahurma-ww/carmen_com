# Amor Stories - headless smoke test (no browser window, nothing in your real profile is touched)
# Opens index.html in headless Edge with a throwaway profile and a test account, then:
#   1. boot      : JS errors while the app starts
#   2. #/dogrula : the in-app data checker (duplicate ids, broken after / scene steps, missing story ...)
#   3. #/duman   : the in-app page sweep (every site, book, lab: errors / empty pages)
#   4. chat      : opens a real chat, sends messages, waits for bot replies, taps an event chip,
#                  checks the status card and looks for broken text (undefined / NaN / {placeholder})
#   5. missing files (scripts / styles that failed to load) during the whole run
# Usage:  powershell -ExecutionPolicy Bypass -File tools\smoke.ps1 [-Quick] [-Show]
#   -Quick : skip the page sweep and the chat (boot + data only, ~20 s)
#   -Show  : print the full lists instead of the first items
# Exit code 0 = all clean, 1 = something to look at, 2 = could not run.
# (ASCII only, for Windows PowerShell 5.1.)

param([switch]$Quick, [switch]$Show)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$utf8 = New-Object System.Text.UTF8Encoding($false)

$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Host 'Microsoft Edge not found.' -ForegroundColor Red; exit 2 }

$udd = Join-Path $env:TEMP ('amor-smoke-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $udd | Out-Null
$url = ([Uri](Join-Path $root 'index.html')).AbsoluteUri + '#/home'
$proc = Start-Process $edge -PassThru -ArgumentList @('--headless=new', '--remote-debugging-port=0', "--user-data-dir=`"$udd`"", '--window-size=420,900',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--mute-audio', '--allow-file-access-from-files', 'about:blank')

$ws = $null
$script:nextId = 0
$script:rx = $null
$script:buf = New-Object byte[] 1048576
$script:boot = New-Object System.Collections.ArrayList   # exceptions / console errors
$script:net = @{}                                         # failed resource url -> count
$script:phase = 'boot'
$script:slow = New-Object System.Collections.ArrayList
$script:chatErr = New-Object System.Collections.ArrayList
$script:lastHash = '?'

function Get-DevToolsUrl {
  $f = Join-Path $udd 'DevToolsActivePort'
  for ($i = 0; $i -lt 100; $i++) { if (Test-Path $f) { $p = (Get-Content $f -TotalCount 1); if ($p) { break } }; Start-Sleep -Milliseconds 100 }
  if (-not $p) { throw 'Edge did not open a DevTools port.' }
  for ($i = 0; $i -lt 50; $i++) {
    try { $t = Invoke-RestMethod "http://127.0.0.1:$p/json/list" -UseBasicParsing; $pg = @($t | Where-Object { $_.type -eq 'page' })[0]; if ($pg) { return $pg.webSocketDebuggerUrl } } catch { }
    Start-Sleep -Milliseconds 100
  }
  throw 'No page target in Edge.'
}

function Read-Message([int]$ms) {
  $sb = New-Object IO.MemoryStream
  while ($true) {
    if (-not $script:rx) { $script:rx = $ws.ReceiveAsync((New-Object ArraySegment[byte] -ArgumentList (, $script:buf)), [Threading.CancellationToken]::None) }
    if (-not $script:rx.Wait($ms)) { return $null }
    $r = $script:rx.Result; $script:rx = $null
    $sb.Write($script:buf, 0, $r.Count)
    if ($r.EndOfMessage) { break }
  }
  $txt = $utf8.GetString($sb.ToArray())
  return ($txt | ConvertFrom-Json)
}

function Add-Event($m) {
  switch ($m.method) {
    'Runtime.exceptionThrown' {
      $d = $m.params.exceptionDetails
      $t = if ($d.exception -and $d.exception.description) { ($d.exception.description -split "`n")[0] } else { $d.text }
      if ($d.url) { $t += ' (' + ($d.url -split '/')[-1] + ':' + ($d.lineNumber + 1) + ')' }
      if ($script:phase -eq 'boot') { [void]$script:boot.Add($t) } elseif ($script:phase -eq 'chat') { [void]$script:chatErr.Add($t) }
    }
    'Runtime.consoleAPICalled' {
      if ($m.params.type -eq 'error') {
        $t = 'console.error: ' + (($m.params.args | ForEach-Object { if ($_.value) { $_.value } else { $_.description } }) -join ' ')
        if ($script:phase -eq 'boot') { [void]$script:boot.Add($t) } elseif ($script:phase -eq 'chat') { [void]$script:chatErr.Add($t) }
      }
    }
    'Log.entryAdded' {
      $e = $m.params.entry
      # fig:tph:... = lazy figure placeholder, swapped by phSwap (not a real file)
      # character / mod photos are no longer used (drawn figures instead): their missing files are not reported
      if ($e.level -eq 'error' -and $e.source -eq 'network' -and $e.url -and -not $e.url.StartsWith('fig:') -and $e.url -notmatch '/(characters|mods)/.+\.(jpe?g|png|webp|gif)$') { $k = $e.url -replace '^file:///[^#?]*?/Carmen/', ''; $script:net[$k] = 1 + [int]$script:net[$k] }
    }
  }
}

function Invoke-Cdp([string]$method, $params = @{}, [int]$timeoutMs = 30000) {
  $id = ++$script:nextId
  $json = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $bytes = $utf8.GetBytes($json)
  $ws.SendAsync((New-Object ArraySegment[byte] -ArgumentList (, $bytes)), [Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()
  $end = [DateTime]::Now.AddMilliseconds($timeoutMs)
  while ([DateTime]::Now -lt $end) {
    $m = Read-Message 500
    if (-not $m) { continue }
    if ($m.id -eq $id) { if ($m.error) { throw "$method : $($m.error.message)" }; return $m.result }
    if ($m.method) { Add-Event $m }
  }
  throw "$method timed out"
}

# Drain events for a while (lets the page run)
function Wait-Page([int]$ms) {
  $end = [DateTime]::Now.AddMilliseconds($ms)
  while ([DateTime]::Now -lt $end) { $m = Read-Message 200; if ($m -and $m.method) { Add-Event $m } }
}

function Invoke-Js([string]$expr, [int]$timeoutMs = 30000) {
  $r = Invoke-Cdp 'Runtime.evaluate' @{ expression = $expr; returnByValue = $true; awaitPromise = $true } $timeoutMs
  if ($r.exceptionDetails) { throw ('page JS: ' + $r.exceptionDetails.exception.description) }
  return $r.result.value
}

function Wait-Until([string]$expr, [int]$timeoutMs) {
  $end = [DateTime]::Now.AddMilliseconds($timeoutMs)
  while ([DateTime]::Now -lt $end) {
    # a heavy page can block the main thread for a while: keep polling instead of giving up (late replies are ignored by id)
    try { $v = Invoke-Js "[!!($expr), location.hash]" 15000; $script:lastHash = $v[1]; if ($v[0]) { return $true } } catch {
      if ($_.Exception.Message -notmatch 'timed out') { throw }
      [void]$script:slow.Add("main thread blocked > 15 s after $($script:lastHash)")
    }
    Wait-Page 500
  }
  return $false
}

function Write-List($items, [string]$color) {
  $n = if ($Show) { $items.Count } else { [Math]::Min(8, $items.Count) }
  $items | Select-Object -First $n | ForEach-Object { Write-Host "      $_" -ForegroundColor $color }
  if ($items.Count -gt $n) { Write-Host "      ... +$($items.Count - $n) (use -Show)" -ForegroundColor DarkGray }
}

$fail = 0
$t0 = Get-Date
try {
  $ws = New-Object Net.WebSockets.ClientWebSocket
  $ws.Options.KeepAliveInterval = [TimeSpan]::FromSeconds(20)
  $ws.ConnectAsync([Uri](Get-DevToolsUrl), [Threading.CancellationToken]::None).Wait()
  [void](Invoke-Cdp 'Runtime.enable'); [void](Invoke-Cdp 'Log.enable'); [void](Invoke-Cdp 'Page.enable')
  # test account so the login screen does not open (only in this throwaway profile)
  [void](Invoke-Cdp 'Page.addScriptToEvaluateOnNewDocument' @{ source = "try{if(!localStorage.getItem('amor-stories:v2'))localStorage.setItem('amor-stories:v2',JSON.stringify({user:{name:'Smoke',money:1000}}))}catch(e){}" })
  [void](Invoke-Cdp 'Page.navigate' @{ url = $url })

  Write-Host ''
  Write-Host '  Amor Stories - smoke test' -ForegroundColor Magenta

  # 1. boot
  $ok = Wait-Until "document.readyState==='complete'&&!!document.querySelector('#view')&&document.querySelector('#view').children.length>0" 60000
  Wait-Page 2500
  $bootErr = Invoke-Js "(function(){var b=document.getElementById('bootErr');return b&&b.offsetParent?b.textContent.slice(0,300):''})()"
  if (-not $ok) { [void]$script:boot.Add('home page did not render in 60 s') }
  if ($bootErr) { [void]$script:boot.Add('bootErr: ' + $bootErr) }
  $auth = Invoke-Js "!!document.getElementById('auScreen')"
  if ($auth) { [void]$script:boot.Add('login screen is open (test account not accepted)') }
  $bootList = @($script:boot | Select-Object -Unique)
  if ($bootList.Count) { $fail = 1; Write-Host "  [FAIL] boot: $($bootList.Count) error(s)" -ForegroundColor Red; Write-List $bootList 'Red' }
  else { Write-Host '  [ OK ] boot' -ForegroundColor Green }
  $script:phase = 'run'

  # 2. data checker
  [void](Invoke-Js "location.hash='#/dogrula'")
  [void](Wait-Until "!!document.getElementById('ckAgain')" 30000)
  Wait-Page 500
  $checks = Invoke-Js @"
[...document.querySelectorAll('#view details.card')].map(function(d){
  var s=d.querySelector('summary').textContent.replace(/\s+/g,' ').trim(), a=d.querySelector('div.about');
  return {s:s, warn:s.indexOf('⚠')===0, l:a?a.textContent.split(' · ').map(function(x){return x.trim()}).filter(Boolean):[]};
})
"@
  $checks = @($checks)
  $warn = @($checks | Where-Object { $_.warn })
  if (-not $checks.Count) { $fail = 1; Write-Host '  [FAIL] data checker did not render' -ForegroundColor Red }
  elseif ($warn.Count) {
    $fail = 1
    Write-Host "  [WARN] data: $($warn.Count) of $($checks.Count) checks have problems" -ForegroundColor Yellow
    foreach ($w in $warn) { Write-Host "    $($w.s)" -ForegroundColor Yellow; Write-List @($w.l) 'DarkYellow' }
  } else { Write-Host "  [ OK ] data: $($checks.Count) checks clean" -ForegroundColor Green }

  # 3. page sweep
  if (-not $Quick) {
    [void](Invoke-Js "location.hash='#/duman'")
    [void](Wait-Until "!!document.getElementById('smGo')" 30000)
    $n = Invoke-Js "document.querySelector('#view .pg-hero, #view')&&(document.body.innerText.match(/(\d+) (sayfa|pages?)/)||[])[1]||'?'"
    Write-Host "  ...  page sweep: $n pages (about $([Math]::Round([int]("0$n") * 1.3 / 60 + 0.5)) min)" -ForegroundColor DarkGray
    [void](Invoke-Js "document.getElementById('smGo').click()")
    Wait-Page 1500
    $done = Wait-Until "location.hash==='#/duman'&&!!document.querySelector('#view .sec-title')" 1800000
    if (-not $done) { $fail = 1; Write-Host '  [FAIL] page sweep did not finish in 30 min' -ForegroundColor Red }
    else {
      $sweep = Invoke-Js @"
({t:document.querySelector('#view .sec-title').textContent.replace(/\s+/g,' ').trim(),
  bad:[...document.querySelectorAll('#view .me-hist')].map(function(e){var a=e.querySelector('a');return (a?a.getAttribute('href'):'?')+'  ->  '+[...e.querySelectorAll('small')].map(function(s){return s.textContent}).join(' | ')})})
"@
      $bad = @($sweep.bad)
      if ($bad.Count) { $fail = 1; Write-Host "  [FAIL] pages: $($sweep.t)" -ForegroundColor Red; Write-List $bad 'Red' }
      else { Write-Host "  [ OK ] pages: $($sweep.t)" -ForegroundColor Green }
    }
  }

  # 4. chat: a real chat (CarmenEvents session "dus" -> teacher), typed messages, bot replies, event chip, status card
  if (-not $Quick) {
    $script:phase = 'chat'
    $cp = New-Object System.Collections.ArrayList
    [void](Invoke-Js "location.hash='#/events/seans-dus'")
    $ok = Wait-Until "!!document.querySelector('[data-evsntry]')" 30000
    if ($ok) { [void](Invoke-Js "document.querySelector('[data-evsntry]').click()"); $ok = Wait-Until "!!document.getElementById('msgInput')&&location.hash.indexOf('#/chat/')===0" 30000 }
    if (-not $ok) { [void]$cp.Add('chat did not open (#/events/seans-dus -> [data-evsntry])') }
    else {
      Wait-Page 1500
      # JS string literals (\u escapes keep this file ASCII)
      $lines = @('merhaba', 'nasılsın?', 'bugün çok güzelsin', 'neden?', 'seni öpebilir miyim', 'hadi yatağa gidelim', 'soyun', 'how are you?', 'asdfgh qwerty')
      $sent = 0; $got = 0; $maxMs = 0
      $replied = "(function(){var a=[].slice.call(document.querySelectorAll('#msgs .msg')),k=-1;a.forEach(function(e,i){if(e.classList.contains('me'))k=i});return k>=0&&a.slice(k+1).some(function(e){return e.classList.contains('her')})})()"
      foreach ($l in $lines) {
        $ms = Invoke-Js "(function(){var i=document.getElementById('msgInput');if(!i)return -1;i.value='$l';i.dispatchEvent(new Event('input',{bubbles:true}));var t=performance.now();document.getElementById('composer').requestSubmit();return Math.round(performance.now()-t)})()"
        if ($ms -lt 0) { [void]$cp.Add("message box disappeared after $sent messages"); break }
        $sent++; $maxMs = [Math]::Max($maxMs, $ms)
        if (Wait-Until $replied 15000) { $got++ } else { [void]$cp.Add("no reply in 15 s to: $l") }
      }
      # event chip (Kisayollar bar): one click must add something to the chat; taps are ignored while she is still typing (cs.playing), so let her finish first
      Wait-Page 5000
      $n0 = Invoke-Js "document.querySelectorAll('#msgs .ev-card').length"
      # an event chip, not a scene chip (scene chips may only start the scene with a toast); 🎬 = clapper board
      $chip = Invoke-Js "(function(){var bs=[].slice.call(document.querySelectorAll('#evQuick:not([hidden]) button')),b=bs.filter(function(x){return x.textContent.trim().indexOf('🎬')!==0})[0]||bs[0];if(!b)return '';var t=b.textContent.replace(/\s+/g,' ').trim();b.click();return t})()"
      if ($chip) {
        Wait-Page 1200
        # events with variants (askSubs) first open a picker sheet: take its first option
        [void](Invoke-Js "(function(){var o=document.querySelector('.sheet-wrap [data-subpick]');if(o)o.click();return !!o})()")
        # a picked event can wait for your next message (one picked event per write): send one, then its card must be there
        $cards = "document.querySelectorAll('#msgs .ev-card').length>$n0"
        if (-not (Wait-Until $cards 3000)) {
          [void](Invoke-Js "(function(){var i=document.getElementById('msgInput');i.value='devam';i.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('composer').requestSubmit()})()")
          if (-not (Wait-Until $cards 15000)) { [void]$cp.Add("event chip did nothing (not even after the next message): $chip") }
        }
      }
      else { [void]$cp.Add('no event chip (#evQuick) shown') }
      # status card: make sure it is on, then it must have content
      [void](Invoke-Js "(function(){var b=document.getElementById('statBtn');if(b&&!b.classList.contains('on'))b.click()})()"); Wait-Page 800
      if (-not (Invoke-Js "(function(){var s=document.getElementById('stCard');return !!s&&!s.hidden&&s.textContent.trim().length>0})()")) { [void]$cp.Add('status card (stats on) is hidden or empty') }
      # broken text in bubbles: undefined / NaN / [object / null / unfilled {placeholder}
      $odd = @(Invoke-Js "[].slice.call(document.querySelectorAll('#msgs .msg, #msgs .sys')).map(function(e){return e.textContent.replace(/\s+/g,' ').trim()}).filter(function(t){return /undefined|\bNaN\b|\[object |\bnull\b|\{[a-zçğıöşü]+(:[^}]*)?\}/.test(t)}).map(function(t){return 'broken text: '+t.slice(0,120)})")
      $odd | Where-Object { $_ } | ForEach-Object { [void]$cp.Add($_) }
    }
    $script:phase = 'run'
    $cp.AddRange(@($script:chatErr | Select-Object -Unique))
    $sum = if ($ok) { "$sent sent, $got replies, chip: $(if ($chip) { $chip } else { '-' }), slowest send $maxMs ms" } else { '' }
    if ($cp.Count) { $fail = 1; Write-Host "  [FAIL] chat: $sum" -ForegroundColor Red; Write-List @($cp) 'Red' }
    else { Write-Host "  [ OK ] chat: $sum" -ForegroundColor Green }
  }

  if ($script:slow.Count) { Write-Host '  [WARN] slow page (main thread blocked)' -ForegroundColor Yellow; Write-List @($script:slow) 'DarkYellow' }

  # 5. missing files
  $miss = @($script:net.Keys | Sort-Object)
  if ($miss.Count) { $fail = 1; Write-Host "  [WARN] $($miss.Count) file(s) failed to load" -ForegroundColor Yellow; Write-List $miss 'DarkYellow' }
  else { Write-Host '  [ OK ] no missing files' -ForegroundColor Green }
} catch {
  Write-Host ('  Smoke test could not run: ' + $_.Exception.Message + " (last page: $($script:lastHash))") -ForegroundColor Red
  $fail = 2
} finally {
  try { if ($ws -and $ws.State -eq 'Open') { [void](Invoke-Cdp 'Browser.close' @{} 3000) } } catch { }
  try { if (-not $proc.HasExited) { $proc.WaitForExit(3000) | Out-Null; if (-not $proc.HasExited) { Stop-Process -Id $proc.Id -Force } } } catch { }
  # child processes (renderer, gpu, crashpad) of this throwaway profile only; left alive they keep the console open and the run never ends
  $leaf = Split-Path $udd -Leaf
  Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.Contains($leaf) } | ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force -ErrorAction Stop } catch { } }
  Start-Sleep -Milliseconds 500
  try { Remove-Item -Recurse -Force $udd -ErrorAction Stop } catch { }
}
Write-Host ("  " + [Math]::Round(((Get-Date) - $t0).TotalSeconds) + ' s') -ForegroundColor DarkGray
Write-Host ''
exit $fail
