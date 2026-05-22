@echo off
setlocal enabledelayedexpansion

echo ========================================
echo Building AG Multi for Windows
echo ========================================

REM Check for Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install it from https://nodejs.org/
    pause
    goto :EOF
)

REM Check for npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed.
    pause
    goto :EOF
)

echo [1/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    goto :EOF
)

echo [2/3] Building the extension...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed.
    pause
    goto :EOF
)

echo [3/3] Packaging for Windows (win32-x64)...
call npm run package:win
if %errorlevel% neq 0 (
    echo [ERROR] Packaging failed.
    pause
    goto :EOF
)

echo.
echo ========================================
echo Build Successful!
echo The .vsix file is generated in the root directory.
echo ========================================
pause
