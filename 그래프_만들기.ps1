$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$inputDir = Join-Path $root 'graph_input'
$outputDir = Join-Path $root 'graph_output'
New-Item -ItemType Directory -Path $inputDir,$outputDir -Force | Out-Null

function Read-ZipText($zip, $name) {
  $entry = $zip.GetEntry($name)
  if ($null -eq $entry) { return $null }
  $reader = New-Object System.IO.StreamReader($entry.Open())
  try { return $reader.ReadToEnd() } finally { $reader.Dispose() }
}

function Get-ColumnNumber($reference) {
  $letters = ($reference -replace '\d','').ToUpperInvariant()
  $number = 0
  foreach ($letter in $letters.ToCharArray()) { $number = $number * 26 + ([int][char]$letter - 64) }
  return $number - 1
}

function Read-XlsxSheets($path) {
  $zip = [System.IO.Compression.ZipFile]::OpenRead($path)
  try {
    $shared = @()
    $sharedText = Read-ZipText $zip 'xl/sharedStrings.xml'
    if ($sharedText) {
      [xml]$sharedXml = $sharedText
      $shared = @($sharedXml.SelectNodes("//*[local-name()='si']") | ForEach-Object { $_.InnerText })
    }
    $workbookText = Read-ZipText $zip 'xl/workbook.xml'
    [xml]$workbook = $workbookText
    $sheets = @()
    $sheetNumber = 0
    foreach ($sheet in $workbook.SelectNodes("//*[local-name()='sheets']/*[local-name()='sheet']")) {
      $sheetNumber++
      $sheetText = Read-ZipText $zip ("xl/worksheets/sheet{0}.xml" -f $sheetNumber)
      if (-not $sheetText) { continue }
      [xml]$sheetXml = $sheetText
      $rows = @()
      foreach ($row in $sheetXml.SelectNodes("//*[local-name()='sheetData']/*[local-name()='row']")) {
        $cells = @{}
        foreach ($cell in $row.SelectNodes("*[local-name()='c']")) {
          $value = [string]$cell.v
          if ($cell.t -eq 's' -and $value -ne '') { $value = $shared[[int]$value] }
          elseif ($cell.t -eq 'inlineStr') { $value = $cell.InnerText }
          $cells[(Get-ColumnNumber $cell.r)] = $value
        }
        if ($cells.Count -gt 0) {
          $last = ($cells.Keys | Measure-Object -Maximum).Maximum
          $rowValues = for ($i=0; $i -le $last; $i++) { if ($cells.ContainsKey($i)) { $cells[$i] } else { '' } }
          $rows += ,@($rowValues)
        }
      }
      $sheets += [pscustomobject]@{ Name=[string]$sheet.name; Rows=$rows }
    }
    return $sheets
  } finally { $zip.Dispose() }
}

function Read-InputFile($path) {
  if ([IO.Path]::GetExtension($path).ToLowerInvariant() -eq '.csv') {
    $rows = @(Import-Csv -LiteralPath $path | ForEach-Object { ,(@($_.PSObject.Properties | ForEach-Object { [string]$_.Value })) })
    $headers = @(Import-Csv -LiteralPath $path | Select-Object -First 1 | ForEach-Object { $_.PSObject.Properties.Name })
    return @([pscustomobject]@{ Name=[IO.Path]::GetFileNameWithoutExtension($path); Rows=@(,$headers)+$rows })
  }
  return Read-XlsxSheets $path
}

function Convert-ToNumber($value) {
  if ($null -eq $value -or [string]::IsNullOrWhiteSpace([string]$value)) { return $null }
  $number = 0.0
  if ([double]::TryParse(([string]$value).Trim().Replace(',',''), [Globalization.NumberStyles]::Any, [Globalization.CultureInfo]::InvariantCulture, [ref]$number)) { return $number }
  return $null
}

function Build-Charts($sheets) {
  $charts = @()
  foreach ($sheet in $sheets) {
    $rows = @($sheet.Rows)
    if ($rows.Count -lt 2) { continue }
    $header = @($rows[0]); $maxColumns = ($rows | ForEach-Object { $_.Count } | Measure-Object -Maximum).Maximum
    $series = @()
    for ($column=1; $column -lt $maxColumns; $column++) {
      $values=@(); $valid=0
      for ($r=1; $r -lt $rows.Count; $r++) { $raw = if($column -lt $rows[$r].Count){$rows[$r][$column]}else{''}; $n=Convert-ToNumber $raw; if($null -ne $n){$valid++}; $values += $n }
      if ($valid -gt 0) {
        $name = if ($column -lt $header.Count -and -not [string]::IsNullOrWhiteSpace($header[$column])) {[string]$header[$column]} else { "열 $($column+1)" }
        $series += [pscustomobject]@{ Name=$name; Values=$values }
      }
    }
    if ($series.Count -eq 0) { continue }
    $x=@(); for($r=1;$r -lt $rows.Count;$r++){ $x += if($rows[$r].Count -gt 0){[string]$rows[$r][0]}else{[string]$r} }
    $charts += [pscustomobject]@{ Title=[string]$sheet.Name; X=$x; Series=$series }
  }
  return $charts
}

$template = @'
<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>그래프 결과</title>
<style>body{margin:0;background:#f5f7fb;color:#20243a;font-family:Arial,'Malgun Gothic',sans-serif}main{max-width:1200px;margin:auto;padding:32px 18px 60px}h1{margin:0 0 8px}.sub{color:#70758c;margin:0 0 25px}.card{background:white;border:1px solid #e5e8f1;border-radius:18px;padding:20px;margin:18px 0;box-shadow:0 8px 25px #27336b0b}.chart{width:100%;height:auto}.legend{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px;color:#70758c;font-size:12px}.legend span{display:inline-flex;align-items:center;gap:5px}.dot{width:10px;height:10px;border-radius:50%}</style></head><body><main><h1>자동 생성 그래프</h1><p class="sub">첫 번째 열은 가로축, 숫자로 인식된 열은 꺾은선 그래프로 표시했습니다.</p><div id="charts"></div></main>
<script>const charts=__DATA__,N='http://www.w3.org/2000/svg';function e(t,a,s){let x=document.createElementNS(N,t);for(let k in a)x.setAttribute(k,a[k]);if(s!==undefined)x.textContent=s;return x}function draw(c,ci){let W=900,H=390,L=58,R=22,T=38,B=58,flat=c.Series.flatMap(s=>s.Values.filter(v=>v!==null)),mx=Math.max(...flat),top=mx?Math.ceil(mx/5)*5:1,px=W-L-R,py=H-T-B,sx=i=>L+i*(px/(c.X.length-1)),sy=v=>T+py-(v/top)*py,g=e('g',{}),svg=e('svg',{viewBox:`0 0 ${W} ${H}`,class:'chart'});svg.append(e('rect',{x:0,y:0,width:W,height:H,rx:15,fill:'#fff',stroke:'#e5e8f1'}));svg.append(e('text',{x:22,y:27,'font-size':20,'font-weight':700,fill:'#20243a'},c.Title));for(let i=0;i<=5;i++){let v=top*i/5,y=sy(v);svg.append(e('line',{x1:L,x2:W-R,y1:y,y2:y,stroke:'#e5e8f1'}));svg.append(e('text',{x:L-9,y:y+4,'text-anchor':'end','font-size':11,fill:'#70758c'},Number(v.toFixed(2))))}c.X.forEach((v,i)=>svg.append(e('text',{x:sx(i),y:H-20,'text-anchor':'middle','font-size':10,fill:'#70758c'},v)));c.Series.forEach((s,j)=>{let col=['#4b5563','#e45756','#2f80ed','#f2994a','#27ae60','#9b51e0','#00a6a6','#f2c94c'][j%8],last=null; s.Values.forEach((v,i)=>{if(v===null){last=null;return}if(last!==null)svg.append(e('line',{x1:sx(last),y1:sy(s.Values[last]),x2:sx(i),y2:sy(v),stroke:col,'stroke-width':2.5,'stroke-linecap':'round'}));svg.append(e('circle',{cx:sx(i),cy:sy(v),r:3,fill:col}));last=i});let z=document.createElement('span');z.innerHTML=`<i class="dot" style="background:${col}"></i>${s.Name}`;g.append(z)}document.getElementById('charts').appendChild(svg);let div=document.createElement('div');div.className='legend';div.appendChild(g);document.getElementById('charts').appendChild(div)}charts.forEach(draw)</script></body></html>
'@

$files = @(
  Get-ChildItem -LiteralPath $inputDir -File | Where-Object { $_.Extension -in '.xlsx','.csv' }
  Get-ChildItem -LiteralPath $root -File | Where-Object { $_.Extension -in '.xlsx','.csv' }
)
if ($files.Count -eq 0) { Write-Host "graph_input 폴더에 .xlsx 또는 .csv 파일을 넣어 주세요."; exit 0 }
foreach ($file in $files) {
  try {
    $charts = Build-Charts (Read-InputFile $file.FullName)
    if ($charts.Count -eq 0) { Write-Warning "$($file.Name): 숫자 데이터 열을 찾지 못했습니다."; continue }
    $json = $charts | ConvertTo-Json -Compress -Depth 10
    $html = $template.Replace('__DATA__',$json)
    $safe = [IO.Path]::GetFileNameWithoutExtension($file.Name) -replace '[\\/:*?"<>|]','_'
    $outputPath = Join-Path -Path $outputDir -ChildPath ($safe + '_graph.html')
    Set-Content -LiteralPath $outputPath -Value $html -Encoding UTF8
    Write-Host "Done: $($safe)_graph.html"
  } catch { Write-Warning "$($file.Name) 처리 실패: $($_.Exception.Message)" }
}
