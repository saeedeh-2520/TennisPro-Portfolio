@echo off
setlocal
cd /d "%~dp0"
set "URL=http://127.0.0.1:4176/customer.html#shop"
where py >nul 2>nul
if %errorlevel%==0 (
  start "" "%URL%"
  py -m http.server 4176
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "" "%URL%"
    python -m http.server 4176
  ) else (
    echo Python was not found. Install Python 3 or use another static web server.
    pause
  )
)
endlocal
