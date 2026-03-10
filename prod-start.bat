@echo off
cd /d "C:\Users\Chaitra S\OneDrive\Desktop\career-app"
color 0A
echo ========================================
echo    🚀 PRODUCTION MODE - CAREER PLATFORM
echo ========================================
echo.
echo [✓] Starting production server...
echo [✓] Optimized for performance
echo [✓] Caching enabled
echo [✓] Error handling active
echo.
echo Installing compression package (if needed)...
call npm install compression --no-save
echo.
echo.
echo ========================================
echo    SERVER WILL START IN 3 SECONDS...
echo ========================================
timeout /t 3 /nobreak >nul
cls
echo.
echo ========================================
echo    🚀 PRODUCTION SERVER STARTING
echo ========================================
echo.
node server-production.js
pause