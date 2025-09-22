@echo off
echo Starting DocAssist USG Abdomen Demo...
echo.

REM Check if we're in the correct directory
if not exist index.html (
    echo Error: index.html not found. Please run this script from the DocAssist directory.
    pause
    exit /b 1
)

REM Start the demo
echo Opening DocAssist with enhanced USG Abdomen functionality...
echo.
echo New Features Added:
echo - Enhanced USG Abdomen knowledge base with detailed findings
echo - 6 comprehensive sample reports (Normal, Gallstones, Fatty Liver, etc.)
echo - Intelligent severity grading (Normal, Mild, Moderate, Severe)
echo - Professional medical terminology and formatting
echo - Interactive sample selection modal
echo.

start "" index.html

echo.
echo Demo Instructions:
echo 1. Click on "USG - Abdomen" scan card
echo 2. Click "Load Sample Report" to see the new sample selection modal
echo 3. Try different samples: Normal Study, Gallstones, Fatty Liver, etc.
echo 4. Generate reports to see enhanced AI processing
echo 5. Export to Word to see professional medical formatting
echo.
echo Press any key to close this demo window...
pause >nul
