Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Building AG Multi for Windows" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Check for Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Node.js is not installed. Please install it from https://nodejs.org/" -ForegroundColor Red
    Read-Host -Prompt "Press Enter to exit"
    return
}

# Check for npm
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] npm is not installed." -ForegroundColor Red
    Read-Host -Prompt "Press Enter to exit"
    return
}

Write-Host "[1/3] Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] npm install failed." -ForegroundColor Red
    Read-Host -Prompt "Press Enter to exit"
    return
}

Write-Host "[2/3] Building the extension..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Build failed." -ForegroundColor Red
    Read-Host -Prompt "Press Enter to exit"
    return
}

Write-Host "[3/3] Packaging for Windows (win32-x64)..." -ForegroundColor Yellow
npm run package:win
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Packaging failed." -ForegroundColor Red
    Read-Host -Prompt "Press Enter to exit"
    return
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Build Successful!" -ForegroundColor Green
Write-Host "The .vsix file is generated in the root directory." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

Read-Host -Prompt "Press Enter to exit"
