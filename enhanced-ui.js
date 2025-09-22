// Enhanced UI Feedback and Error Handling for DocAssist

class UIFeedback {
    static showNotification(message, type = 'info', duration = 3000) {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto-remove after duration
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    }

    static getIcon(type) {
        const icons = {
            'success': 'fa-check-circle',
            'error': 'fa-exclamation-circle',
            'warning': 'fa-exclamation-triangle',
            'info': 'fa-info-circle'
        };
        return icons[type] || 'fa-info-circle';
    }

    static showLoader(element, text = 'Loading...') {
        const originalHTML = element.innerHTML;
        element.setAttribute('data-original-html', originalHTML);
        element.innerHTML = `<div class="loading"></div> ${text}`;
        element.disabled = true;
        return originalHTML;
    }

    static hideLoader(element, customHTML = null) {
        const originalHTML = customHTML || element.getAttribute('data-original-html');
        if (originalHTML) {
            element.innerHTML = originalHTML;
            element.disabled = false;
            element.removeAttribute('data-original-html');
        }
    }

    static showSuccessButton(element, message, duration = 3000) {
        const originalHTML = element.innerHTML;
        const originalColor = element.style.background;
        
        element.innerHTML = `<i class="fas fa-check"></i> ${message}`;
        element.style.background = '#27ae60';
        
        setTimeout(() => {
            element.innerHTML = originalHTML;
            element.style.background = originalColor;
        }, duration);
    }
}

// Enhanced Error Handling
class ErrorHandler {
    static handle(error, context = 'Unknown') {
        console.error(`[${context}] Error:`, error);
        
        let message = 'An unexpected error occurred. Please try again.';
        
        if (error.message) {
            if (error.message.includes('network') || error.message.includes('fetch')) {
                message = 'Network error. Please check your connection and try again.';
            } else if (error.message.includes('permission')) {
                message = 'Permission denied. Please check your browser settings.';
            } else if (error.message.includes('quota') || error.message.includes('storage')) {
                message = 'Storage quota exceeded. Please clear some space and try again.';
            }
        }
        
        UIFeedback.showNotification(message, 'error');
        return message;
    }
}

// Word Document Generation with Better Error Handling
class EnhancedWordGenerator extends WordDocumentGenerator {
    async generateMedicalReport(reportData, scanType) {
        try {
            await this.waitForDocx();
            return await super.generateMedicalReport(reportData, scanType);
        } catch (error) {
            throw new Error(`Failed to generate Word document: ${error.message}`);
        }
    }

    async downloadWordDocument(doc, filename) {
        try {
            return await super.downloadWordDocument(doc, filename);
        } catch (error) {
            if (error.message.includes('quota')) {
                throw new Error('File too large or storage quota exceeded');
            } else if (error.message.includes('permission')) {
                throw new Error('Download blocked by browser. Please check popup settings');
            } else {
                throw new Error(`Download failed: ${error.message}`);
            }
        }
    }
}

// Progress Indicator for Long Operations
class ProgressIndicator {
    constructor() {
        this.element = null;
    }

    show(message = 'Processing...') {
        this.hide(); // Remove any existing indicator
        
        this.element = document.createElement('div');
        this.element.className = 'progress-indicator';
        this.element.innerHTML = `
            <div class="progress-content">
                <div class="progress-spinner"></div>
                <div class="progress-message">${message}</div>
            </div>
        `;
        
        document.body.appendChild(this.element);
    }

    updateMessage(message) {
        if (this.element) {
            const messageEl = this.element.querySelector('.progress-message');
            if (messageEl) {
                messageEl.textContent = message;
            }
        }
    }

    hide() {
        if (this.element && this.element.parentElement) {
            this.element.remove();
            this.element = null;
        }
    }
}

// Enhanced Report Validation
class ReportValidator {
    static validateInput(patientInfo, clinicalFindings, additionalNotes) {
        const errors = [];
        
        if (!clinicalFindings || clinicalFindings.trim().length < 10) {
            errors.push('Clinical findings must be at least 10 characters long');
        }
        
        if (clinicalFindings && clinicalFindings.length > 5000) {
            errors.push('Clinical findings are too long (maximum 5000 characters)');
        }
        
        if (additionalNotes && additionalNotes.length > 2000) {
            errors.push('Additional notes are too long (maximum 2000 characters)');
        }
        
        return errors;
    }

    static validateReportData(reportData) {
        const errors = [];
        
        if (!reportData.technique || reportData.technique.length < 50) {
            errors.push('Technique description is too short');
        }
        
        if (!reportData.findings || Object.keys(reportData.findings).length === 0) {
            errors.push('No findings generated');
        }
        
        if (!reportData.impression || reportData.impression.length < 10) {
            errors.push('Impression is too short');
        }
        
        return errors;
    }
}

// Export enhanced classes
window.UIFeedback = UIFeedback;
window.ErrorHandler = ErrorHandler;
window.EnhancedWordGenerator = EnhancedWordGenerator;
window.ProgressIndicator = ProgressIndicator;
window.ReportValidator = ReportValidator;
