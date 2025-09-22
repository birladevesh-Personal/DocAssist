@echo off
REM DocAssist Version Restore Script
REM Restores files from v1.0.0-stable backup

echo 🔄 DocAssist Version Restore Utility
echo ===================================
echo.
echo This will restore DocAssist to v1.0.0-stable version
echo (the fully working prototype created on July 30, 2025)
echo.
echo ⚠️  WARNING: This will overwrite any changes you've made!
echo.
set /p confirm="Are you sure you want to restore? (y/n): "

if /i "%confirm%"=="y" (
    echo.
    echo 📂 Restoring files from v1.0.0-stable backup...
    
    if exist "versions\v1.0.0-stable\" (
        copy "versions\v1.0.0-stable\*.*" "." /Y >nul
        echo ✅ Successfully restored v1.0.0-stable!
        echo.
        echo 📋 Restored files:
        echo   - index.html
        echo   - styles.css  
        echo   - app.js
        echo   - knowledge-base.js
        echo   - sample-data.js
        echo   - README.md
        echo   - USAGE_GUIDE.md
        echo   - package.json
        echo   - demo.bat
        echo   - demo.sh
        echo.
        echo 🚀 DocAssist is ready to use!
        echo 💡 Double-click index.html to open the application
    ) else (
        echo ❌ ERROR: Backup directory not found!
        echo Please ensure versions\v1.0.0-stable\ exists
    )
) else (
    echo ❌ Restore cancelled. No changes made.
)

echo.
pause
