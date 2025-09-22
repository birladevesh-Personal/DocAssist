@echo off
REM DocAssist Backup Creation Script
REM Creates a new version snapshot

echo 💾 DocAssist Backup Creator
echo ===========================
echo.
echo This will create a backup snapshot of your current DocAssist version
echo.

REM Get version name from user
set /p version_name="Enter version name (e.g., v1.1.0-experimental): "

if "%version_name%"=="" (
    echo ❌ Version name cannot be empty!
    pause
    exit /b 1
)

REM Create version directory
set backup_dir=versions\%version_name%
echo.
echo 📂 Creating backup directory: %backup_dir%

if not exist "versions\" mkdir versions
if exist "%backup_dir%\" (
    echo ⚠️  Directory %backup_dir% already exists!
    set /p overwrite="Overwrite existing backup? (y/n): "
    if /i not "%overwrite%"=="y" (
        echo ❌ Backup cancelled.
        pause
        exit /b 1
    )
) else (
    mkdir "%backup_dir%"
)

echo.
echo 📋 Copying files to backup...

REM Copy all main files
copy *.html "%backup_dir%\" >nul 2>&1
copy *.css "%backup_dir%\" >nul 2>&1
copy *.js "%backup_dir%\" >nul 2>&1
copy *.json "%backup_dir%\" >nul 2>&1
copy *.md "%backup_dir%\" >nul 2>&1
copy *.bat "%backup_dir%\" >nul 2>&1
copy *.sh "%backup_dir%\" >nul 2>&1

REM Create version info file
echo Version: %version_name% > "%backup_dir%\VERSION_INFO.txt"
echo Date: %date% %time% >> "%backup_dir%\VERSION_INFO.txt"
echo Backup created by: %username% >> "%backup_dir%\VERSION_INFO.txt"
echo. >> "%backup_dir%\VERSION_INFO.txt"
echo Files backed up: >> "%backup_dir%\VERSION_INFO.txt"
dir /b *.html *.css *.js *.json *.md *.bat *.sh >> "%backup_dir%\VERSION_INFO.txt" 2>nul

echo ✅ Backup created successfully!
echo.
echo 📁 Backup location: %backup_dir%
echo 📊 Files backed up:
dir /b "%backup_dir%" | findstr /v "VERSION_INFO.txt"
echo.
echo 💡 To restore this version later, copy files from %backup_dir% back to main directory
echo.
pause
