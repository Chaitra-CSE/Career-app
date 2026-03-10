@echo off
cd /d "C:\Users\Chaitra S\OneDrive\Desktop\career-app"
echo ========================================
echo    CAREER DISCOVERY 3D PLATFORM
echo ========================================
echo.
echo Checking Node.js...
node -v
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit
)
echo.
echo Installing dependencies (if needed)...
call npm install
echo.
echo Starting server...
echo.
echo Open your browser and go to: http://localhost:3000
echo.
npm start
pause