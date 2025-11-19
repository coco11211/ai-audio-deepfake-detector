@echo off
REM Build script for Windows

echo ========================================
echo AI Audio Deepfake Detector - Windows Build
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed. Please install Node.js first.
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Python is not installed. Please install Python first.
    exit /b 1
)

echo Step 1: Installing Node dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install Node dependencies
    exit /b 1
)

echo.
echo Step 2: Installing Python dependencies...
cd backend
pip install -r requirements.txt
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install Python dependencies
    cd ..
    exit /b 1
)
cd ..

echo.
echo Step 3: Building React application...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to build React application
    exit /b 1
)

echo.
echo Step 4: Building Windows executable...
call npm run build:win64
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to build Windows executable
    exit /b 1
)

echo.
echo ========================================
echo Build completed successfully!
echo ========================================
echo.
echo The executable can be found in the 'dist' folder.
echo.

pause
