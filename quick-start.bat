@echo off
REM Quick Start Script for GroceryCart App

echo.
echo ========================================
echo   GroceryCart - Online Grocery App
echo   Quick Start Script
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download and install from https://nodejs.org
    pause
    exit /b 1
)

echo [1/4] Node.js version: 
node --version

echo.
echo [2/4] Starting Backend Server...
cd backend
npm install
start cmd /k "npm start"

timeout /t 3

echo.
echo [3/4] Starting Frontend Server...
cd ..\frontend
npm install
start cmd /k "npm start"

echo.
echo [4/4] Setup Complete!
echo.
echo ========================================
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3000
echo   API Docs: http://localhost:5000/api
echo ========================================
echo.
echo Frontend will open automatically in your browser.
echo.
echo Press any key to continue...
pause
