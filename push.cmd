@echo off
rem ============================================================
rem  Kanfan Galaxy - push to GitHub
rem  Usage: double-click, or  push.cmd "your commit message"
rem  The token is injected into the remote url for the push only,
rem  then removed again - it never stays in .git/config.
rem ============================================================
set NODE=%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe
if errorlevel 1 goto :nonode
if not exist "%NODE%" goto :nonode

"%NODE%" "%~dp0push.mjs" %*
set RC=%ERRORLEVEL%
echo.
if not "%RC%"=="0" echo [x] push.cmd exit code %RC%
pause
exit /b %RC%

:nonode
echo [x] node not found: %NODE%
pause
exit /b 1
