# 🔑 Azure API Key Setup Instructions

## For Local Development

After cloning this repository, you need to configure your Azure API key:

### Option 1: Runtime Configuration (Recommended)
1. Open your DocAssist application
2. Open browser console (F12)
3. Run: `window.azureGPT.setAPIKey("your-actual-azure-api-key-here")`
4. The key will be securely stored in browser localStorage

### Option 2: Temporary Local Configuration
1. Open `azure-gpt-integration.js`
2. Find the line: `const localApiKey = "YOUR_API_KEY_HERE";`
3. Replace with: `const localApiKey = "your-actual-azure-api-key-here";`
4. **NEVER commit this change to Git!**

## Important Security Notes

- ✅ API keys are never committed to version control
- ✅ Keys are stored securely in browser localStorage  
- ✅ GitHub push protection prevents accidental key exposure
- ⚠️ Always use environment variables or runtime configuration in production

## Your Azure Configuration

- **Endpoint**: https://birlad-0258-vibe-code-resource.cognitiveservices.azure.com/
- **Model**: gpt-4o-mini
- **Service**: Azure Cognitive Services

## Troubleshooting

If AI features don't work:
1. Check browser console for API key warnings
2. Verify your API key is valid in Azure portal
3. Check API quotas and billing status
4. Run diagnostic tests with `diagnostic-azure-gpt.html`
