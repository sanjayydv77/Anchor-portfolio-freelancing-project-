@echo off
echo ========================================
echo Wedding Anchor Portfolio - Quick Start
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo Dependencies installed!
    echo.
) else (
    echo Dependencies already installed
    echo.
)

echo Make sure MongoDB is running!
echo Windows: net start MongoDB
echo.

echo Choose an option:
echo 1. Start Backend Only (Port 5000)
echo 2. Start Frontend Only (Port 3000)  
echo 3. Start Both (Recommended)
echo.

set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo Starting backend...
    npm run server:dev
) else if "%choice%"=="2" (
    echo Starting frontend...
    npm run dev
) else if "%choice%"=="3" (
    echo Starting both backend and frontend...
    echo Backend: http://localhost:5000
    echo Frontend: http://localhost:3000
    echo.
    echo Please open TWO separate terminal windows:
    echo Terminal 1: npm run server:dev
    echo Terminal 2: npm run dev
    pause
) else (
    echo Invalid choice. Exiting.
    exit /b 1
)
