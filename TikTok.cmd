@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
if exist "..\node-v26.15.0-win-x64\node.exe" set "PATH=%CD%\..\node-v26.15.0-win-x64;%PATH%"
title AlienStudio - TikTok Inbox
node "tiktok\cli.cjs" panel
if errorlevel 1 pause
