@echo off
cls
echo ===============================================
echo   Azure GPT Connection Test - September 19, 2025
echo ===============================================
echo.
echo Testing Azure GPT connection for DocAssist...
echo.
echo Step 1: Opening main application...
start index.html
echo.
echo Step 2: Opening diagnostic tool...
timeout /t 2 >nul
start diagnostic-azure-gpt.html
echo.
echo ===== INSTRUCTIONS =====
echo.
echo 1. Check the main DocAssist app for the AI status indicator
echo    - Look for "🤖 Azure GPT Online" (green) or "🤖 Azure GPT Offline" (red)
echo.
echo 2. In the diagnostic tool:
echo    - Click "Check Azure GPT Status" to see initialization
echo    - Click "Test Direct API Call" to test the connection
echo    - Click "Test Report Generation" to verify full functionality
echo.
echo 3. If you see errors, check the browser console (F12) for details
echo.
echo 4. Common issues on September 19, 2025:
echo    - API key expiration (check Azure portal)
echo    - Service outages (check Azure status)
echo    - Network connectivity issues
echo    - Rate limiting/quota exceeded
echo.
echo Press any key to close this window...
pause >nul
