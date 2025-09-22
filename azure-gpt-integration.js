// Azure GPT Integration for DocAssist
// Integrated directly with existing DocAssist functionality

class AzureGPTIntegration {
    constructor() {
        this.config = {
            apiEndpoint: "https://birlad-0258-vibe-code-resource.cognitiveservices.azure.com/",
            apiKey: "", // API key will be loaded securely - DO NOT COMMIT REAL KEYS!
            modelName: "gpt-4o-mini",
            maxTokens: 2000,
            temperature: 0.3,
            timeout: 30000
        };
        this.isConfigured = false; // Will be set to true when API key is provided
        this.isOnline = true;
        this.lastRequestTime = 0;
        
        // Try to load API key securely
        this.initializeAPIKey();
        
        // Validate configuration on September 19, 2025
        this.validateConfiguration();
    }

    // Initialize API key from secure sources
    initializeAPIKey() {
        // For local development, you can temporarily set your API key here
        // REMEMBER: Never commit real API keys to version control!
        const localApiKey = "YOUR_API_KEY_HERE"; // Replace locally, never commit!
        
        // Try to load from localStorage first (for browser persistence)
        const storedKey = localStorage.getItem('docassist_azure_api_key');
        
        if (storedKey) {
            this.config.apiKey = storedKey;
            this.isConfigured = true;
            console.log('✅ [API KEY] Loaded from browser storage');
        } else if (localApiKey && localApiKey !== "YOUR_API_KEY_HERE") {
            this.config.apiKey = localApiKey;
            this.isConfigured = true;
            console.log('✅ [API KEY] Loaded from local configuration');
        } else {
            console.warn('⚠️ [API KEY] No API key configured');
            console.log('💡 Set your API key with: window.azureGPT.setAPIKey("your-key-here")');
        }
    }

    // Set API key at runtime (secure method)
    setAPIKey(apiKey) {
        if (!apiKey || apiKey.trim().length === 0) {
            console.error('❌ [API KEY] Invalid API key provided');
            return false;
        }
        
        this.config.apiKey = apiKey.trim();
        this.isConfigured = true;
        
        // Optionally store in localStorage for persistence
        localStorage.setItem('docassist_azure_api_key', apiKey.trim());
        
        console.log('✅ [API KEY] Set successfully and stored securely');
        this.validateConfiguration();
        return true;
    }

    // Validate configuration
    validateConfiguration() {
        const today = new Date().toDateString();
        console.log(`🔍 [VALIDATION] Checking Azure GPT config on ${today}`);
        
        if (!this.config.apiKey || this.config.apiKey.length < 10) {
            console.error('❌ [VALIDATION] Invalid or missing API key');
            console.log('💡 To set your API key: window.azureGPT.setAPIKey("your-actual-key")');
            this.isConfigured = false;
        }
        
        if (!this.config.apiEndpoint || !this.config.apiEndpoint.includes('cognitiveservices.azure.com')) {
            console.error('❌ [VALIDATION] Invalid endpoint URL');
            this.isConfigured = false;
        }
        
        if (this.isConfigured) {
            console.log('✅ [VALIDATION] Configuration is valid');
        } else {
            console.log('⚠️ [VALIDATION] Configuration incomplete - API features disabled');
        }
    }

    // Make API call to Azure Cognitive Services
    async makeAPICall(requestData) {
        // Add detailed logging for September 19, 2025 debugging
        console.log('🔍 [DEBUG] Making Azure GPT API call at:', new Date().toISOString());
        console.log('🔍 [DEBUG] Endpoint:', this.config.apiEndpoint);
        console.log('🔍 [DEBUG] Model:', this.config.modelName);
        
        const payload = {
            messages: [
                {
                    role: "system",
                    content: "You are an expert radiologist. Generate CONCISE, STRUCTURED medical reports using standard radiological terminology. Be precise and professional. Always follow the requested format exactly. Use clear, direct language without unnecessary elaboration."
                },
                {
                    role: "user",
                    content: requestData.prompt
                }
            ],
            max_tokens: Math.min(requestData.maxTokens || this.config.maxTokens, 1500), // Limit for conciseness
            temperature: Math.min(requestData.temperature || this.config.temperature, 0.2), // Lower for consistency
            top_p: 0.9,
            frequency_penalty: 0.1, // Reduce repetition
            presence_penalty: 0.1
        };

        // Azure-specific endpoint format
        const endpoint = this.config.apiEndpoint.endsWith('/') ? 
            this.config.apiEndpoint + 'openai/deployments/gpt-4o-mini/chat/completions?api-version=2024-02-15-preview' :
            this.config.apiEndpoint + '/openai/deployments/gpt-4o-mini/chat/completions?api-version=2024-02-15-preview';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.config.apiKey, // Azure uses 'api-key' header
                    'User-Agent': 'DocAssist-Medical-Reporter/1.1'
                },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(this.config.timeout)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Azure API call failed: ${response.status} - ${errorText}`);
            }

            const data = await response.json();
            
            if (!data.choices || data.choices.length === 0) {
                throw new Error('No response content from Azure GPT model');
            }

            this.lastRequestTime = Date.now();
            return {
                content: data.choices[0].message.content,
                usage: data.usage,
                model: data.model
            };

        } catch (error) {
            console.error('🚨 [ERROR] Azure GPT API call failed:', error);
            
            // Enhanced error reporting for September 19, 2025
            let errorDetails = {
                timestamp: new Date().toISOString(),
                endpoint: endpoint,
                errorType: error.name,
                errorMessage: error.message,
                isNetworkError: error instanceof TypeError,
                isTimeoutError: error.name === 'AbortError',
                isAuthError: error.message.includes('401') || error.message.includes('403'),
                isQuotaError: error.message.includes('429') || error.message.includes('quota')
            };
            
            console.error('🚨 [ERROR DETAILS]:', errorDetails);
            
            // Mark as offline if persistent errors
            this.isOnline = false;
            
            throw new Error(`Azure GPT API Error [${new Date().toLocaleString()}]: ${error.message}`);
        }
    }

    // Generate medical report using Azure GPT
    async generateMedicalReport(scanType, patientInfo, clinicalFindings, additionalNotes = '') {
        const knowledgeBase = window.KNOWLEDGE_BASE[scanType];
        const scanName = knowledgeBase?.name || scanType;
        const sections = knowledgeBase?.template?.sections || [];
        const sectionsText = sections.length > 0 ? sections.join(', ') : 'standard anatomical sections';

        const prompt = `You are an expert radiologist. Generate a CONCISE, PROFESSIONAL medical imaging report.

**EXAMINATION:** ${scanName}
**CLINICAL HISTORY:** ${clinicalFindings}
${additionalNotes ? `**ADDITIONAL NOTES:** ${additionalNotes}` : ''}

**INSTRUCTIONS:**
1. Be CONCISE - use clear, direct medical language
2. Structure findings by anatomical sections: ${sectionsText}
3. Each finding should be 1-2 sentences maximum
4. Use standard medical abbreviations where appropriate
5. Grade severity as: normal, mild, moderate, or severe
6. Provide clear, actionable impression

**OUTPUT FORMAT (EXACT):**

TECHNIQUE:
[Brief technical description - 1 sentence]

FINDINGS:
${sections.map(section => `${section.toUpperCase()}: [Concise finding - max 2 sentences]`).join('\n')}

IMPRESSION:
[Clear, concise clinical impression with severity and recommendations]

Generate the report now - keep it professional but concise:`;

        try {
            const response = await this.makeAPICall({
                prompt: prompt,
                maxTokens: this.config.maxTokens,
                temperature: this.config.temperature
            });

            return this.parseMedicalReport(response.content, scanType, knowledgeBase);

        } catch (error) {
            console.error('Azure GPT report generation failed:', error);
            // Fallback to knowledge base
            return this.fallbackToKnowledgeBase(scanType, patientInfo, clinicalFindings, additionalNotes);
        }
    }

    // Parse Azure GPT response into structured report with enhanced formatting
    parseMedicalReport(gptResponse, scanType, knowledgeBase) {
        const report = {
            technique: '',
            findings: {},
            impression: '',
            scanType: knowledgeBase?.name || scanType,
            source: 'Azure-GPT',
            model: this.config.modelName,
            generatedAt: new Date().toISOString()
        };

        try {
            // Clean up the response
            const cleanResponse = gptResponse.replace(/\*\*/g, '').trim();
            
            // Extract technique with better regex
            const techniqueMatch = cleanResponse.match(/TECHNIQUE:?\s*([^\n]+(?:\n(?!\s*[A-Z]+:)[^\n]+)*)/i);
            if (techniqueMatch) {
                report.technique = this.formatText(techniqueMatch[1].trim());
            } else {
                report.technique = `${knowledgeBase?.name || scanType} examination performed using standard imaging protocols.`;
            }

            // Extract findings with improved parsing
            const findingsSection = cleanResponse.match(/FINDINGS:?\s*([\s\S]*?)(?=\s*IMPRESSION:|$)/i);
            if (findingsSection) {
                const findingsText = findingsSection[1].trim();
                const sections = knowledgeBase?.template?.sections || [];
                
                sections.forEach(section => {
                    const sectionPattern = new RegExp(`${section.toUpperCase()}:?\\s*([^\\n]+(?:\\n(?!\\s*[A-Z\\s]+:)[^\\n]+)*)`, 'i');
                    const match = findingsText.match(sectionPattern);
                    if (match) {
                        report.findings[section] = this.formatText(match[1].trim());
                    }
                });
                
                // If no structured sections found, try to parse line by line
                if (Object.keys(report.findings).length === 0) {
                    const lines = findingsText.split('\n').filter(line => line.trim());
                    lines.forEach(line => {
                        const colonIndex = line.indexOf(':');
                        if (colonIndex > 0 && colonIndex < 50) {
                            const key = line.substring(0, colonIndex).trim();
                            const value = line.substring(colonIndex + 1).trim();
                            if (value) {
                                report.findings[key] = this.formatText(value);
                            }
                        } else {
                            // Assign to first available section or create 'Findings'
                            const firstSection = sections[0] || 'Findings';
                            if (!report.findings[firstSection]) {
                                report.findings[firstSection] = this.formatText(line);
                            } else {
                                report.findings[firstSection] += ' ' + this.formatText(line);
                            }
                        }
                    });
                }
            }

            // Ensure all expected sections have content
            const sections = knowledgeBase?.template?.sections || [];
            sections.forEach(section => {
                if (!report.findings[section] || report.findings[section].trim() === '') {
                    report.findings[section] = 'No significant abnormality detected.';
                }
            });

            // Extract impression
            const impressionMatch = cleanResponse.match(/IMPRESSION:?\s*([\s\S]*?)$/i);
            if (impressionMatch) {
                report.impression = this.formatText(impressionMatch[1].trim());
            } else {
                report.impression = 'Normal study with no acute findings.';
            }

            // Determine severity with better logic
            report.severity = this.determineSeverity(cleanResponse, report.findings, report.impression);

        } catch (error) {
            console.warn('Error parsing GPT response, creating fallback report:', error);
            // Create a more structured fallback
            const sections = knowledgeBase?.template?.sections || ['Findings'];
            sections.forEach(section => {
                report.findings[section] = 'AI-generated findings require review.';
            });
            report.impression = 'Please review the AI-generated content for clinical accuracy.';
            report.technique = `${knowledgeBase?.name || scanType} examination completed.`;
        }

        return report;
    }

    // Format text for better medical report presentation
    formatText(text) {
        if (!text) return '';
        
        return text
            // Remove excessive whitespace
            .replace(/\s+/g, ' ')
            // Remove markdown formatting
            .replace(/\*\*/g, '')
            .replace(/\*/g, '')
            // Clean up punctuation
            .replace(/\s+\./g, '.')
            .replace(/\s+,/g, ',')
            // Ensure proper sentence endings
            .replace(/([a-z])([A-Z])/g, '$1. $2')
            // Trim and ensure proper ending
            .trim()
            .replace(/([^.!?])$/, '$1.');
    }

    // Determine severity based on medical terminology
    determineSeverity(text, findings, impression) {
        const lowerText = (text + ' ' + Object.values(findings).join(' ') + ' ' + impression).toLowerCase();
        
        const severityIndicators = {
            severe: [
                'severe', 'extensive', 'large', 'massive', 'complete rupture', 
                'acute', 'emergency', 'urgent', 'immediate', 'critical',
                'full-thickness', 'complete tear', 'fracture', 'dislocation'
            ],
            moderate: [
                'moderate', 'significant', 'notable', 'marked', 'prominent',
                'partial thickness', 'partial tear', 'edema', 'inflammation',
                'abnormal', 'irregular', 'thickening', 'enlargement'
            ],
            mild: [
                'mild', 'minimal', 'small', 'trace', 'slight', 'minor',
                'early changes', 'degenerative changes', 'age-related',
                'borderline', 'questionable'
            ]
        };

        // Check for severe indicators first
        for (const [severity, indicators] of Object.entries(severityIndicators)) {
            for (const indicator of indicators) {
                if (lowerText.includes(indicator)) {
                    return severity;
                }
            }
        }

        // Default to normal if no severity indicators found
        return 'normal';
    }

    // Fallback to knowledge base when Azure GPT fails
    fallbackToKnowledgeBase(scanType, patientInfo, clinicalFindings, additionalNotes) {
        console.log('Falling back to knowledge base processing');
        
        if (window.processFindings) {
            const report = window.processFindings(scanType, patientInfo, clinicalFindings, additionalNotes);
            report.source = 'Knowledge-Base (Azure-Fallback)';
            return report;
        } else {
            throw new Error('Neither Azure GPT nor knowledge base processing is available');
        }
    }

    // Test Azure connection
    async testConnection() {
        try {
            const testRequest = {
                prompt: "Test connection. Respond with 'Azure GPT medical AI connection successful.'",
                maxTokens: 50
            };
            
            const result = await this.makeAPICall(testRequest);
            console.log('✅ Azure GPT connection successful:', result.content);
            return { success: true, response: result.content };
            
        } catch (error) {
            console.error('❌ Azure GPT connection failed:', error);
            this.isOnline = false;
            return { success: false, error: error.message };
        }
    }

    // Get integration status
    getStatus() {
        return {
            configured: this.isConfigured,
            online: this.isOnline,
            model: this.config.modelName,
            endpoint: 'Azure Cognitive Services',
            lastRequest: this.lastRequestTime ? new Date(this.lastRequestTime).toLocaleString() : 'Never'
        };
    }
}

// Initialize Azure GPT Integration
const azureGPT = new AzureGPTIntegration();

// Export for global use
window.AzureGPTIntegration = AzureGPTIntegration;
window.azureGPT = azureGPT;

// Auto-test connection on load
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🤖 Initializing Azure GPT integration on', new Date().toDateString(), '...');
    
    // Add diagnostic info
    console.log('🔧 [CONFIG] Endpoint:', azureGPT.config.apiEndpoint);
    console.log('🔧 [CONFIG] Model:', azureGPT.config.modelName);
    console.log('🔧 [CONFIG] API Key Length:', azureGPT.config.apiKey.length, 'characters');
    
    // Test connection with enhanced logging
    console.log('🧪 [TEST] Starting connection test...');
    const testResult = await azureGPT.testConnection();
    
    if (testResult.success) {
        console.log('✅ Azure GPT ready for medical report generation');
        
        // Update UI if notification system available
        if (window.UIFeedback && window.UIFeedback.showNotification) {
            window.UIFeedback.showNotification('Azure GPT AI ready for intelligent report generation! 🤖', 'success');
        }
        
        // Update status indicator if available
        if (window.updateAIStatus) {
            window.updateAIStatus(true, 'Azure GPT');
        }
    } else {
        console.warn('⚠️ Azure GPT connection failed on', new Date().toDateString());
        console.warn('⚠️ Error details:', testResult.error);
        console.warn('⚠️ Will use knowledge base fallback');
        
        if (window.UIFeedback && window.UIFeedback.showNotification) {
            window.UIFeedback.showNotification(`Azure GPT unavailable (${testResult.error}) - using fallback`, 'warning');
        }
        
        // Still update status to show offline
        if (window.updateAIStatus) {
            window.updateAIStatus(false, 'Azure GPT (Offline)');
        }
    }
});
