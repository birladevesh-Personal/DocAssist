/**
 * Voice Input System for DocAssist
 * Provides speech recognition functionality for all text input fields
 */

class VoiceInputManager {
    constructor() {
        this.recognition = null;
        this.isRecording = false;
        this.currentFieldId = null;
        this.initializeSpeechRecognition();
    }

    // Initialize Web Speech API
    initializeSpeechRecognition() {
        // Check for browser support
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            console.warn('Speech recognition not supported in this browser');
            this.showVoiceNotSupported();
            return;
        }

        // Initialize speech recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        // Configure recognition settings
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';
        this.recognition.maxAlternatives = 1;

        // Set up event handlers
        this.setupEventHandlers();
    }

    // Set up speech recognition event handlers
    setupEventHandlers() {
        if (!this.recognition) return;

        this.recognition.onstart = () => {
            console.log('Voice recognition started');
            this.isRecording = true;
            this.updateVoiceButtonState(this.currentFieldId, 'recording');
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                } else {
                    interimTranscript += transcript;
                }
            }

            this.updateFieldWithTranscript(finalTranscript, interimTranscript);
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.handleVoiceError(event.error);
            this.stopRecording();
        };

        this.recognition.onend = () => {
            console.log('Voice recognition ended');
            this.isRecording = false;
            this.updateVoiceButtonState(this.currentFieldId, 'idle');
        };
    }

    // Start voice input for a specific field
    startVoiceInput(fieldId) {
        if (!this.recognition) {
            this.showVoiceNotSupported();
            return;
        }

        if (this.isRecording) {
            this.stopRecording();
            return;
        }

        this.currentFieldId = fieldId;
        
        // Request microphone permission and start recognition
        try {
            this.recognition.start();
            this.showVoiceInstructions();
        } catch (error) {
            console.error('Error starting speech recognition:', error);
            this.handleVoiceError('permission-denied');
        }
    }

    // Stop voice recording
    stopRecording() {
        if (this.recognition && this.isRecording) {
            this.recognition.stop();
        }
    }

    // Update field with transcribed text
    updateFieldWithTranscript(finalTranscript, interimTranscript) {
        if (!this.currentFieldId) return;

        const field = document.getElementById(this.currentFieldId);
        if (!field) return;

        // Get current value
        let currentValue = field.value;

        // Add final transcript to the field
        if (finalTranscript.trim()) {
            // Add proper spacing if there's existing content
            if (currentValue.trim()) {
                currentValue += ' ' + finalTranscript.trim();
            } else {
                currentValue = finalTranscript.trim();
            }
            
            field.value = currentValue;
            
            // Show temporary feedback
            this.showTranscriptionFeedback('Added: "' + finalTranscript.trim() + '"');
        }

        // Show interim results as placeholder or hint
        if (interimTranscript.trim()) {
            this.showInterimFeedback(interimTranscript.trim());
        }
    }

    // Update voice button visual state
    updateVoiceButtonState(fieldId, state) {
        if (!fieldId) return;
        
        const button = document.querySelector(`button[onclick="startVoiceInput('${fieldId}')"]`);
        if (!button) return;

        const icon = button.querySelector('i');
        
        // Remove all state classes
        button.classList.remove('recording', 'processing', 'error');
        
        switch (state) {
            case 'recording':
                button.classList.add('recording');
                icon.className = 'fas fa-stop';
                button.title = 'Click to stop recording';
                break;
            case 'processing':
                button.classList.add('processing');
                icon.className = 'fas fa-spinner fa-spin';
                button.title = 'Processing...';
                break;
            case 'error':
                button.classList.add('error');
                icon.className = 'fas fa-exclamation-triangle';
                button.title = 'Error - Click to try again';
                setTimeout(() => {
                    this.updateVoiceButtonState(fieldId, 'idle');
                }, 3000);
                break;
            default: // idle
                icon.className = 'fas fa-microphone';
                button.title = 'Click to speak';
                break;
        }
    }

    // Show voice instructions
    showVoiceInstructions() {
        this.showNotification('🎤 Listening... Speak clearly and click the microphone again when finished.', 'info', 5000);
    }

    // Show transcription feedback
    showTranscriptionFeedback(message) {
        this.showNotification('✅ ' + message, 'success', 3000);
    }

    // Show interim feedback
    showInterimFeedback(text) {
        // Create or update interim feedback element
        let feedbackEl = document.getElementById('voice-interim-feedback');
        if (!feedbackEl) {
            feedbackEl = document.createElement('div');
            feedbackEl.id = 'voice-interim-feedback';
            feedbackEl.className = 'voice-interim-feedback';
            document.body.appendChild(feedbackEl);
        }
        
        feedbackEl.textContent = 'Hearing: "' + text + '"';
        feedbackEl.style.display = 'block';
        
        // Clear after a delay
        setTimeout(() => {
            if (feedbackEl.textContent === 'Hearing: "' + text + '"') {
                feedbackEl.style.display = 'none';
            }
        }, 1000);
    }

    // Handle voice recognition errors
    handleVoiceError(error) {
        let message = 'Voice input error occurred.';
        
        switch (error) {
            case 'no-speech':
                message = '🎤 No speech detected. Please try again.';
                break;
            case 'audio-capture':
                message = '🎤 Microphone not accessible. Please check permissions.';
                break;
            case 'not-allowed':
            case 'permission-denied':
                message = '🎤 Microphone permission denied. Please allow microphone access and try again.';
                break;
            case 'network':
                message = '🎤 Network error. Please check your connection.';
                break;
            case 'aborted':
                message = '🎤 Voice input was cancelled.';
                break;
        }
        
        this.showNotification(message, 'error', 5000);
        this.updateVoiceButtonState(this.currentFieldId, 'error');
    }

    // Show browser not supported message
    showVoiceNotSupported() {
        this.showNotification('🎤 Voice input is not supported in this browser. Please use Chrome, Edge, or Safari.', 'warning', 8000);
        
        // Hide all voice buttons
        const voiceButtons = document.querySelectorAll('.voice-btn');
        voiceButtons.forEach(btn => {
            btn.style.display = 'none';
        });
    }

    // Show notification to user
    showNotification(message, type = 'info', duration = 4000) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `voice-notification voice-notification-${type}`;
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto-remove after duration
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    // Clear all voice input content from a field
    clearFieldVoiceContent(fieldId) {
        const field = document.getElementById(fieldId);
        if (field) {
            field.value = '';
            this.showNotification('🗑️ Field cleared', 'info', 2000);
        }
    }
}

// Initialize voice input manager when page loads
let voiceInputManager;

document.addEventListener('DOMContentLoaded', function() {
    voiceInputManager = new VoiceInputManager();
});

// Global function to start voice input (called from HTML onclick)
function startVoiceInput(fieldId) {
    if (voiceInputManager) {
        voiceInputManager.startVoiceInput(fieldId);
    }
}

// Global function to clear voice input
function clearVoiceInput(fieldId) {
    if (voiceInputManager) {
        voiceInputManager.clearFieldVoiceContent(fieldId);
    }
}
