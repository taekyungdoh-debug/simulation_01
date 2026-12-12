@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0make_graphs.ps1"
echo.
start "" "%~dp0graph_output"
echo The graph_output folder has been opened.
pause
