@echo off
title JZW Architects - Local Website Draft
set "PATH=C:\Program Files\nodejs;%PATH%"
set "ASTRO_TELEMETRY_DISABLED=1"
cd /d "%~dp0"
echo Starting JZW Architects local preview at http://localhost:4321 ...
echo (Press Ctrl+C to stop)
echo.
start "" http://localhost:4321
npm run dev
pause
