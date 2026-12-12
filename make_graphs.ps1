$target = Get-ChildItem -LiteralPath $PSScriptRoot -Filter '*.ps1' | Where-Object { $_.Name -ne 'make_graphs.ps1' } | Select-Object -First 1
if ($null -eq $target) { Write-Host 'Graph generator script was not found.'; exit 1 }
& $target.FullName
