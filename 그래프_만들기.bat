@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0그래프_만들기.ps1"
echo.
echo graph_output 폴더에서 생성된 그래프를 확인하세요.
pause
