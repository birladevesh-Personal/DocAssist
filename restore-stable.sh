#!/bin/bash

# DocAssist Version Restore Script
# Restores files from v1.0.0-stable backup

echo "🔄 DocAssist Version Restore Utility"
echo "==================================="
echo ""
echo "This will restore DocAssist to v1.0.0-stable version"
echo "(the fully working prototype created on July 30, 2025)"
echo ""
echo "⚠️  WARNING: This will overwrite any changes you've made!"
echo ""
read -p "Are you sure you want to restore? (y/n): " confirm

if [[ $confirm == [yY] || $confirm == [yY][eE][sS] ]]; then
    echo ""
    echo "📂 Restoring files from v1.0.0-stable backup..."
    
    if [ -d "versions/v1.0.0-stable/" ]; then
        cp versions/v1.0.0-stable/* . 2>/dev/null
        echo "✅ Successfully restored v1.0.0-stable!"
        echo ""
        echo "📋 Restored files:"
        echo "  - index.html"
        echo "  - styles.css"  
        echo "  - app.js"
        echo "  - knowledge-base.js"
        echo "  - sample-data.js"
        echo "  - README.md"
        echo "  - USAGE_GUIDE.md"
        echo "  - package.json"
        echo "  - demo.bat"
        echo "  - demo.sh"
        echo ""
        echo "🚀 DocAssist is ready to use!"
        echo "💡 Open index.html in your browser to use the application"
    else
        echo "❌ ERROR: Backup directory not found!"
        echo "Please ensure versions/v1.0.0-stable/ exists"
    fi
else
    echo "❌ Restore cancelled. No changes made."
fi

echo ""
read -p "Press Enter to continue..."
