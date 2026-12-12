$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$envPath = Join-Path $PSScriptRoot '.env'
if (Test-Path -LiteralPath $envPath) {
  foreach ($line in [System.IO.File]::ReadAllLines($envPath, [System.Text.Encoding]::UTF8)) {
    $entry = $line.Trim()
    if (-not $entry -or $entry.StartsWith('#')) { continue }
    $separator = $entry.IndexOf('=')
    if ($separator -lt 1) { continue }
    $name = $entry.Substring(0, $separator).Trim()
    if ($name -notin @('OPENAI_API_KEY', 'OPENAI_MODEL', 'PORT')) { continue }
    if ([Environment]::GetEnvironmentVariable($name, 'Process')) { continue }
    $value = $entry.Substring($separator + 1).Trim()
    if ($value.Length -ge 2 -and (($value.StartsWith('"') -and $value.EndsWith('"')) -or ($value.StartsWith("'") -and $value.EndsWith("'")))) {
      $value = $value.Substring(1, $value.Length - 2)
    }
    [Environment]::SetEnvironmentVariable($name, $value, 'Process')
  }
}
$modelName = if ($env:OPENAI_MODEL) { $env:OPENAI_MODEL.Trim() } else { 'gpt-6-astra' }
$port = 8765
if ($env:PORT) {
  $parsedPort = 0
  if (-not [int]::TryParse($env:PORT, [ref]$parsedPort) -or $parsedPort -lt 1024 -or $parsedPort -gt 65535) {
    Write-Host 'PORT는 1024에서 65535 사이의 숫자로 설정해 주세요.' -ForegroundColor Red
    exit 1
  }
  $port = $parsedPort
}

if (-not $env:OPENAI_API_KEY) {
  Write-Host 'OpenAI API 키가 필요합니다. 입력값은 화면에 표시되지 않고 이 서버 실행 동안만 메모리에 보관됩니다.' -ForegroundColor Yellow
  $secureKey = Read-Host 'OpenAI API 키 입력' -AsSecureString
  if ($secureKey.Length -eq 0) {
    Write-Host 'API 키가 없어 AI 앱을 시작할 수 없습니다.' -ForegroundColor Red
    exit 1
  }
  $keyPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
  try {
    $env:OPENAI_API_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPointer)
  } finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPointer)
  }
}

function Send-Response($Stream, [int]$Status, [string]$ContentType, [byte[]]$Body) {
  $reason = switch ($Status) {
    200 { 'OK' }
    400 { 'Bad Request' }
    404 { 'Not Found' }
    405 { 'Method Not Allowed' }
    413 { 'Payload Too Large' }
    502 { 'Bad Gateway' }
    503 { 'Service Unavailable' }
    default { 'Internal Server Error' }
  }
  $crlf = [string][char]13 + [char]10
  $head = 'HTTP/1.1 ' + $Status + ' ' + $reason + $crlf +
    'Content-Type: ' + $ContentType + $crlf +
    'Content-Length: ' + $Body.Length + $crlf +
    'Cache-Control: no-store' + $crlf +
    'Connection: close' + $crlf + $crlf
  $headBytes = [Text.Encoding]::ASCII.GetBytes($head)
  $Stream.Write($headBytes, 0, $headBytes.Length)
  if ($Body.Length -gt 0) { $Stream.Write($Body, 0, $Body.Length) }
  $Stream.Flush()
}

function Send-Json($Stream, [int]$Status, $Value) {
  $json = ConvertTo-Json -InputObject $Value -Depth 20 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  Send-Response $Stream $Status 'application/json; charset=utf-8' $bytes
}

function Read-HttpRequest($Stream) {
  $headerBytes = New-Object 'System.Collections.Generic.List[byte]'
  while ($true) {
    $value = $Stream.ReadByte()
    if ($value -lt 0) { throw '연결이 중단되었습니다.' }
    [void]$headerBytes.Add([byte]$value)
    $count = $headerBytes.Count
    if ($count -gt 65536) { throw 'HTTP 헤더가 너무 큽니다.' }
    if ($count -ge 4 -and $headerBytes[$count - 4] -eq 13 -and $headerBytes[$count - 3] -eq 10 -and $headerBytes[$count - 2] -eq 13 -and $headerBytes[$count - 1] -eq 10) { break }
  }
  $headerText = [Text.Encoding]::ASCII.GetString($headerBytes.ToArray())
  $crlf = [string][char]13 + [char]10
  $lines = $headerText.Split([string[]]@($crlf), [StringSplitOptions]::None)
  $requestParts = $lines[0].Split(' ')
  $headers = @{}
  for ($i = 1; $i -lt $lines.Length; $i++) {
    $colon = $lines[$i].IndexOf(':')
    if ($colon -gt 0) {
      $headers[$lines[$i].Substring(0, $colon).Trim().ToLowerInvariant()] = $lines[$i].Substring($colon + 1).Trim()
    }
  }
  $length = 0
  if ($headers.ContainsKey('content-length')) { $length = [int]$headers['content-length'] }
  if ($length -gt 20MB) { throw [System.IO.InvalidDataException]::new('요청 파일이 너무 큽니다.') }
  $body = New-Object byte[] $length
  $offset = 0
  while ($offset -lt $length) {
    $read = $Stream.Read($body, $offset, $length - $offset)
    if ($read -le 0) { throw '요청 내용을 모두 받지 못했습니다.' }
    $offset += $read
  }
  return [PSCustomObject]@{
    Method = $requestParts[0]
    Path = ($requestParts[1] -split '\?')[0]
    Body = [Text.Encoding]::UTF8.GetString($body)
  }
}

$schema = @{
  type = 'object'
  additionalProperties = $false
  properties = @{
    visual_observations = @{ type = 'array'; items = @{ type = 'string' } }
    cause_candidates = @{
      type = 'array'
      items = @{
        type = 'object'
        additionalProperties = $false
        properties = @{
          cause = @{ type = 'string' }
          evidence_strength = @{ type = 'string'; enum = @('strong', 'moderate', 'weak') }
          evidence = @{ type = 'string' }
          alternative_explanation = @{ type = 'string' }
          checks = @{ type = 'array'; items = @{ type = 'string' } }
        }
        required = @('cause', 'evidence_strength', 'evidence', 'alternative_explanation', 'checks')
      }
    }
    missing_information = @{ type = 'array'; items = @{ type = 'string' } }
    analysis_note = @{ type = 'string' }
  }
  required = @('visual_observations', 'cause_candidates', 'missing_information', 'analysis_note')
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
try {
  $listener.Start()
  Write-Host "식물 AI 관찰 앱: http://127.0.0.1:$port/" -ForegroundColor Green
  Write-Host '서버를 종료하려면 이 창에서 Ctrl+C를 누르세요.'
  try { Start-Process "http://127.0.0.1:$port/" } catch { }
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    try {
      $request = Read-HttpRequest $stream
      if ($request.Method -eq 'GET' -and $request.Path -in @('/', '/index.html', '/script.js', '/style.css')) {
        $fileName = switch ($request.Path) {
          '/' { 'index.html' }
          '/index.html' { 'index.html' }
          '/script.js' { 'script.js' }
          '/style.css' { 'style.css' }
        }
        $filePath = Join-Path $PSScriptRoot $fileName
        $contentType = switch ([IO.Path]::GetExtension($filePath)) {
          '.html' { 'text/html; charset=utf-8' }
          '.js' { 'application/javascript; charset=utf-8' }
          '.css' { 'text/css; charset=utf-8' }
        }
        $fileBytes = [IO.File]::ReadAllBytes($filePath)
        Send-Response $stream 200 $contentType $fileBytes
      } elseif ($request.Method -eq 'POST' -and $request.Path -eq '/api/analyze-plant') {
        if (-not $env:OPENAI_API_KEY) {
          Send-Json $stream 503 @{ error = '실행하기.bat을 다시 시작하고 OpenAI API 키를 입력해 주세요.' }
          continue
        }
        try {
          $clientInput = ConvertFrom-Json -InputObject $request.Body
          $observation = [string]$clientInput.observation
          $conditions = [string]$clientInput.conditions
          $photoDataUrl = [string]$clientInput.photoDataUrl
          if ([string]::IsNullOrWhiteSpace($observation)) { Send-Json $stream 400 @{ error = '관찰한 변화를 입력해 주세요.' }; continue }
          if ($photoDataUrl -notmatch '^data:image/(png|jpeg|gif);base64,[A-Za-z0-9+/=]+$') { Send-Json $stream 400 @{ error = 'PNG, JPG 또는 GIF 사진을 선택해 주세요.' }; continue }

          $prompt = @"
식물 실험의 관찰 사진과 사용자가 적은 변화 및 실험 조건을 함께 분석하세요.
사진에서 직접 확인되는 모양·색·잎의 위치를 먼저 기술하고, 그것을 원인으로 단정하지 마세요.
사용자가 관찰한 변화와 실험 조건을 가설을 세우는 데 사용하세요. 사진 한 장만으로 전후 변화나 병해충을 확정할 수 없음을 고려하세요.
가능한 원인 가설을 최대 3개까지 우선순위로 제시하고, 각 후보마다 사진 및 입력 내용에서 찾은 구체적인 근거, 근거 강도, 다른 가능한 설명, 대조군과 비교할 수 있는 확인 방법을 제안하세요.
근거가 약하면 낮은 강도로 표시하고, 판단에 중요한 정보가 부족하면 missing_information에 질문을 적으세요.
질병이나 영양 문제를 확정 진단하지 말고, 추정 근거와 관찰 사실을 분리해 한국어로 답하세요.

관찰한 변화: $observation
실험 조건 및 달라진 점: $conditions
"@
          $userContent = @(
            @{ type = 'input_text'; text = $prompt },
            @{ type = 'input_image'; image_url = $photoDataUrl; detail = 'high' }
          )
          $apiBody = @{
            model = $modelName
            store = $false
            instructions = 'You are a careful plant-experiment analysis assistant. Follow the user prompt and return only the requested structured analysis in Korean.'
            input = @(@{ role = 'user'; content = $userContent })
            text = @{ format = @{ type = 'json_schema'; name = 'plant_cause_analysis'; strict = $true; schema = $schema } }
            max_output_tokens = 1600
          } | ConvertTo-Json -Depth 20 -Compress

          $apiResponse = Invoke-RestMethod -Uri 'https://api.openai.com/v1/responses' -Method Post -Headers @{ Authorization = ('Bearer ' + $env:OPENAI_API_KEY) } -ContentType 'application/json; charset=utf-8' -Body $apiBody -TimeoutSec 120
          $outputText = $null
          foreach ($outputItem in $apiResponse.output) {
            if ($outputItem.type -eq 'message') {
              foreach ($contentItem in $outputItem.content) {
                if ($contentItem.type -eq 'output_text') { $outputText = $contentItem.text; break }
              }
            }
            if ($outputText) { break }
          }
          if (-not $outputText) { throw '모델이 구조화된 분석 결과를 반환하지 않았습니다.' }
          $analysis = ConvertFrom-Json -InputObject $outputText
          Send-Json $stream 200 $analysis
        } catch {
          $detail = $_.ErrorDetails.Message
          if ($detail) { Write-Host ('OpenAI API 응답: ' + $detail) -ForegroundColor DarkYellow }
          $friendly = 'AI 분석 요청이 실패했습니다. OpenAI API 키, API 계정 사용 설정, 인터넷 연결을 확인해 주세요.'
          if ($detail -match 'insufficient_quota|billing') { $friendly = 'OpenAI API 사용 한도 또는 결제 설정을 확인해 주세요.' }
          elseif ($detail -match 'invalid_api_key|Incorrect API key') { $friendly = 'OpenAI API 키가 올바르지 않습니다. 실행하기.bat을 다시 시작해 새 키를 입력해 주세요.' }
          Send-Json $stream 502 @{ error = $friendly }
        }
      } else {
        Send-Json $stream 404 @{ error = '요청한 주소를 찾지 못했습니다.' }
      }
    } catch {
      try { Send-Json $stream 400 @{ error = '요청을 읽지 못했습니다. 사진 용량을 확인하고 다시 시도해 주세요.' } } catch { }
    } finally {
      $stream.Dispose()
      $client.Close()
    }
  }
} finally {
  $listener.Stop()
}
