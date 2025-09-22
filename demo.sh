#!/bin/bash

# DocAssist Demo Script
# This script demonstrates the DocAssist application

echo "🩻 Welcome to DocAssist Demo!"
echo "================================"
echo ""
echo "DocAssist is an AI-powered medical imaging reporting assistant"
echo "that helps doctors generate professional radiology reports."
echo ""
echo "🌟 Key Features:"
echo "  ✅ Support for MRI (Knee, Brain, Ankle) and USG (Abdomen)"
echo "  ✅ AI-powered template matching and report generation"
echo "  ✅ Professional medical report formatting"
echo "  ✅ Works completely offline - no internet required"
echo "  ✅ Free and open source"
echo ""
echo "🚀 Starting DocAssist..."
echo ""

# Check if Python is available for local server
if command -v python3 &> /dev/null; then
    echo "📡 Starting local server with Python 3..."
    echo "🌐 DocAssist will be available at: http://localhost:8080"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "================================"
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "📡 Starting local server with Python 2..."
    echo "🌐 DocAssist will be available at: http://localhost:8080"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo "================================"
    python -m SimpleHTTPServer 8080
else
    echo "❌ Python not found!"
    echo ""
    echo "Alternative options:"
    echo "1. Open index.html directly in your web browser"
    echo "2. Install Python and run this script again"
    echo "3. Use any other local web server"
    echo ""
    echo "📂 Double-click on index.html to open DocAssist"
fi
