// DocAssist Main Application Logic
let currentScanType = null;
let currentReportData = null;
let wordGenerator = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeScanSelection();
    setCurrentDate();
    initializeWordGenerator();
});

// Initialize Word Generator
function initializeWordGenerator() {
    wordGenerator = new EnhancedWordGenerator();
}

// Scan Type Selection
function initializeScanSelection() {
    const scanCards = document.querySelectorAll('.scan-card');
    
    scanCards.forEach(card => {
        card.addEventListener('click', function() {
            const scanType = this.getAttribute('data-scan');
            selectScanType(scanType);
        });
    });
}

function selectScanType(scanType) {
    currentScanType = scanType;
    
    // Update UI
    const scanCards = document.querySelectorAll('.scan-card');
    scanCards.forEach(card => {
        card.classList.remove('selected');
        if (card.getAttribute('data-scan') === scanType) {
            card.classList.add('selected');
        }
    });
    
    // Show input section
    setTimeout(() => {
        showInputSection(scanType);
    }, 300);
}

function showInputSection(scanType) {
    const scanSelection = document.querySelector('.scan-selection');
    const inputSection = document.querySelector('.input-section');
    const selectedScanDisplay = document.getElementById('selected-scan-display');
    
    // Update selected scan display
    const scanName = KNOWLEDGE_BASE[scanType].name;
    selectedScanDisplay.innerHTML = `<strong>Selected:</strong> ${scanName}`;
    
    // Hide scan selection and show input section
    scanSelection.style.display = 'none';
    inputSection.style.display = 'block';
    inputSection.classList.add('fade-in');
    
    // Scroll to input section
    inputSection.scrollIntoView({ behavior: 'smooth' });
    
    // Clear previous inputs
    clearInputs();
}

function changeScantType() {
    const scanSelection = document.querySelector('.scan-selection');
    const inputSection = document.querySelector('.input-section');
    const reportSection = document.querySelector('.report-section');
    
    // Show scan selection, hide others
    scanSelection.style.display = 'block';
    inputSection.style.display = 'none';
    reportSection.style.display = 'none';
    
    // Reset selection
    currentScanType = null;
    const scanCards = document.querySelectorAll('.scan-card');
    scanCards.forEach(card => card.classList.remove('selected'));
    
    // Scroll to top
    document.querySelector('.scan-selection').scrollIntoView({ behavior: 'smooth' });
}

function clearInputs() {
    document.getElementById('patient-info').value = '';
    document.getElementById('clinical-findings').value = '';
    document.getElementById('additional-notes').value = '';
}

// Enhanced Report Generation with Azure GPT Integration
async function generateReport() {
    const patientInfo = document.getElementById('patient-info').value.trim();
    const clinicalFindings = document.getElementById('clinical-findings').value.trim();
    const additionalNotes = document.getElementById('additional-notes').value.trim();
    
    // Enhanced validation
    const validationErrors = ReportValidator.validateInput(patientInfo, clinicalFindings, additionalNotes);
    if (validationErrors.length > 0) {
        UIFeedback.showNotification(validationErrors[0], 'error');
        document.getElementById('clinical-findings').focus();
        return;
    }
    
    if (!currentScanType) {
        UIFeedback.showNotification('Please select a scan type first.', 'warning');
        return;
    }
    
    // Show loading state with enhanced UI
    const generateBtn = document.querySelector('.generate-btn');
    UIFeedback.showLoader(generateBtn, 'Generating AI Report...');
    
    // Show progress indicator
    const progress = new ProgressIndicator();
    progress.show('Processing clinical findings...');
    
    try {
        let report;
        
        // Parse patient info for structured data
        const patientData = parsePatientInfo(patientInfo);
        
        // Try Azure GPT first if available
        if (window.azureGPT && window.azureGPT.isOnline) {
            progress.updateMessage('🤖 Connecting to Azure GPT AI...');
            
            try {
                report = await window.azureGPT.generateMedicalReport(
                    currentScanType,
                    patientData,
                    clinicalFindings,
                    additionalNotes
                );
                
                progress.updateMessage('✅ AI report generated successfully!');
                
                // Add AI-specific metadata
                report.aiGenerated = true;
                report.generationMethod = 'Azure GPT';
                
                UIFeedback.showNotification('🤖 AI-powered report generated successfully!', 'success');
                
            } catch (azureError) {
                console.warn('Azure GPT failed, using fallback:', azureError);
                progress.updateMessage('⚠️ AI unavailable, using knowledge base...');
                
                // Fallback to knowledge base
                report = processFindings(currentScanType, patientData, clinicalFindings, additionalNotes);
                report.aiGenerated = false;
                report.generationMethod = 'Knowledge Base (Azure Fallback)';
                
                UIFeedback.showNotification('Using knowledge base (AI temporarily unavailable)', 'warning');
            }
        } else {
            // Use knowledge base directly
            progress.updateMessage('📚 Generating report using knowledge base...');
            
            report = processFindings(currentScanType, patientData, clinicalFindings, additionalNotes);
            report.aiGenerated = false;
            report.generationMethod = 'Knowledge Base';
            
            UIFeedback.showNotification('Report generated using medical knowledge base', 'success');
        }
        
        // Validate generated report
        const reportErrors = ReportValidator.validateReportData({
            technique: report.technique,
            findings: report.findings,
            impression: report.impression
        });
        
        if (reportErrors.length > 0) {
            throw new Error(`Report generation failed: ${reportErrors[0]}`);
        }
        
        // Display the generated report with AI indication
        displayEnhancedReport(report);
        
        // Store report data for Word generation
        currentReportData = {
            scanType: currentScanType,
            patientName: patientData.name || patientInfo,
            patientAge: patientData.age || '',
            patientGender: patientData.gender || '',
            clinicalHistory: clinicalFindings + (additionalNotes ? '\n\n' + additionalNotes : ''),
            technique: report.technique,
            findings: report.findings,
            impression: report.impression,
            studyDate: new Date().toLocaleDateString(),
            generationMethod: report.generationMethod,
            aiGenerated: report.aiGenerated,
            dob: patientData.dob || '',
            mrn: patientData.mrn || '',
            referringPhysician: ''
        };
        
        // Hide progress and show success
        progress.hide();
        UIFeedback.hideLoader(generateBtn);
        
    } catch (error) {
        progress.hide();
        UIFeedback.hideLoader(generateBtn);
        ErrorHandler.handle(error, 'Report Generation');
    }
}

// Parse patient info string into structured data
function parsePatientInfo(patientInfoString) {
    const patientData = {
        name: '',
        age: '',
        gender: '',
        dob: '',
        mrn: '',
        clinicalHistory: ''
    };
    
    if (!patientInfoString) return patientData;
    
    // Try to parse structured patient info
    // Expected formats: "John Doe | Age: 45 | Gender: Male" or "John Doe | DOB: 1980-01-01 | MRN: 12345"
    const parts = patientInfoString.split('|').map(part => part.trim());
    
    if (parts.length > 0) {
        patientData.name = parts[0];
    }
    
    parts.forEach(part => {
        const lowerPart = part.toLowerCase();
        if (lowerPart.startsWith('age:')) {
            patientData.age = part.split(':')[1].trim();
        } else if (lowerPart.startsWith('gender:')) {
            patientData.gender = part.split(':')[1].trim();
        } else if (lowerPart.startsWith('dob:')) {
            patientData.dob = part.split(':')[1].trim();
        } else if (lowerPart.startsWith('mrn:')) {
            patientData.mrn = part.split(':')[1].trim();
        }
    });
    
    return patientData;
}

// Enhanced report display with AI indicators
function displayEnhancedReport(report) {
    const inputSection = document.querySelector('.input-section');
    const reportSection = document.querySelector('.report-section');
    const reportOutput = document.getElementById('report-output');
    const reportScanType = document.getElementById('report-scan-type');
    
    // Update report meta information with AI indicator
    const aiIndicator = report.aiGenerated ? 
        '<span class="ai-badge">🤖 AI Generated</span>' : 
        '<span class="kb-badge">📚 Knowledge Base</span>';
    
    reportScanType.innerHTML = `${report.scanType} ${aiIndicator}`;
    
    // Generate enhanced report HTML
    let reportHTML = `
        <div class="report-header">
            <div class="generation-info">
                <span class="generation-method">${report.generationMethod}</span>
                <span class="generation-time">${new Date().toLocaleString()}</span>
            </div>
        </div>
        
        <div class="report-technique">
            <h4>Technique</h4>
            <p>${report.technique}</p>
        </div>
        
        <div class="report-findings">
            <h4>Findings</h4>
    `;
    
    // Display findings sections
    if (typeof report.findings === 'object') {
        Object.entries(report.findings).forEach(([section, content]) => {
            reportHTML += `
                <div class="findings-section">
                    <h5>${section}:</h5>
                    <p>${content}</p>
                </div>
            `;
        });
    } else {
        reportHTML += `<p>${report.findings}</p>`;
    }
    
    reportHTML += `
        </div>
        
        <div class="report-impression">
            <h4>Impression</h4>
            <p><strong>${report.impression}</strong></p>
        </div>
    `;
    
    // Add clinical correlation if available (AI feature)
    if (report.clinicalCorrelation) {
        reportHTML += `
            <div class="report-correlation">
                <h4>Clinical Correlation</h4>
                <p><em>${report.clinicalCorrelation}</em></p>
            </div>
        `;
    }
    
    // Add severity indicator if available
    if (report.severity) {
        const severityClass = `severity-${report.severity}`;
        reportHTML += `
            <div class="report-severity ${severityClass}">
                <h4>Assessment</h4>
                <p>Overall severity: <span class="severity-label">${report.severity.charAt(0).toUpperCase() + report.severity.slice(1)}</span></p>
            </div>
        `;
    }
    
    reportOutput.innerHTML = reportHTML;
    
    // Show report section with animation
    reportSection.style.display = 'block';
    inputSection.style.display = 'none';
    
    // Smooth scroll to report
    reportSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Show success feedback
    showReportActions();
}

// Show report action buttons
function showReportActions() {
    const actionButtons = document.querySelectorAll('.report-actions button');
    actionButtons.forEach((button, index) => {
        setTimeout(() => {
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Update AI status indicator
function updateAIStatus(isOnline, provider = 'Azure GPT') {
    let statusIndicator = document.getElementById('ai-status-indicator');
    
    if (!statusIndicator) {
        // Create status indicator if it doesn't exist
        const header = document.querySelector('.header');
        if (header) {
            statusIndicator = document.createElement('div');
            statusIndicator.id = 'ai-status-indicator';
            statusIndicator.className = 'ai-status-indicator';
            header.appendChild(statusIndicator);
        }
    }
    
    if (statusIndicator) {
        statusIndicator.className = `ai-status-indicator ${isOnline ? 'ai-online' : 'ai-offline'}`;
        statusIndicator.innerHTML = isOnline ? 
            `🤖 ${provider} Online` : 
            '📚 Knowledge Base Mode';
        statusIndicator.title = isOnline ? 
            `Connected to ${provider} for AI-powered report generation` : 
            'Using local knowledge base for report generation';
    }
}

function displayReport(report) {
    // Use the enhanced display function for backward compatibility
    displayEnhancedReport(report);
}

// Report Actions
async function downloadWordReport() {
    if (!currentReportData) {
        UIFeedback.showNotification('No report data available. Please generate a report first.', 'warning');
        return;
    }

    const progress = new ProgressIndicator();
    
    try {
        const wordBtn = document.querySelector('.word-btn');
        UIFeedback.showLoader(wordBtn, 'Generating Word...');
        progress.show('Creating Word document...');

        // Generate Word document
        progress.updateMessage('Processing report template...');
        const doc = await wordGenerator.generateMedicalReport(currentReportData, currentReportData.scanType);
        
        // Generate filename
        const filename = wordGenerator.generateFilename(
            currentReportData.scanType,
            currentReportData.patientName,
            currentReportData.studyDate
        );

        // Download document
        progress.updateMessage('Preparing download...');
        await wordGenerator.downloadWordDocument(doc, filename);

        // Hide progress and show success
        progress.hide();
        UIFeedback.hideLoader(wordBtn);
        UIFeedback.showSuccessButton(wordBtn, 'Downloaded!');
        UIFeedback.showNotification(`Word document "${filename}" downloaded successfully!`, 'success');

    } catch (error) {
        progress.hide();
        const wordBtn = document.querySelector('.word-btn');
        UIFeedback.hideLoader(wordBtn);
        ErrorHandler.handle(error, 'Word Document Generation');
    }
}

function loadSampleReport() {
    if (!currentScanType) {
        UIFeedback.showNotification('Please select a scan type first.', 'warning');
        return;
    }

    let sampleReport = null;

    // Check for USG Abdomen specific samples first
    if (currentScanType === 'usg-abdomen' && window.USG_ABDOMEN_SAMPLE_REPORTS) {
        // Show a modal to let user select from different USG samples
        showUSGSampleSelection();
        return;
    }

    // Check for existing sample reports
    const samples = SAMPLE_REPORTS[currentScanType];
    if (!samples) {
        UIFeedback.showNotification('No sample reports available for this scan type yet.', 'info');
        return;
    }

    // Use the first sample report
    sampleReport = samples.sample1;
    
    // Fill in the form with sample data
    loadSampleIntoForm(sampleReport);
}

function showUSGSampleSelection() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-heart-pulse"></i> Select USG Abdomen Sample Report</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="sample-grid">
                    <div class="sample-card" data-sample="normalStudy">
                        <i class="fas fa-check-circle" style="color: #28a745;"></i>
                        <h4>Normal Study</h4>
                        <p>Routine screening examination with normal findings</p>
                    </div>
                    <div class="sample-card" data-sample="gallstones">
                        <i class="fas fa-exclamation-triangle" style="color: #ffc107;"></i>
                        <h4>Cholelithiasis</h4>
                        <p>Multiple gallstones with RUQ pain</p>
                    </div>
                    <div class="sample-card" data-sample="fattyLiver">
                        <i class="fas fa-liver" style="color: #fd7e14;"></i>
                        <h4>Fatty Liver</h4>
                        <p>Hepatic steatosis with elevated enzymes</p>
                    </div>
                    <div class="sample-card" data-sample="renalStones">
                        <i class="fas fa-kidney" style="color: #dc3545;"></i>
                        <h4>Renal Calculi</h4>
                        <p>Bilateral kidney stones with flank pain</p>
                    </div>
                    <div class="sample-card" data-sample="acutePancreatitis">
                        <i class="fas fa-fire" style="color: #e74c3c;"></i>
                        <h4>Acute Pancreatitis</h4>
                        <p>Severe epigastric pain with elevated enzymes</p>
                    </div>
                    <div class="sample-card" data-sample="liverCirrhosis">
                        <i class="fas fa-lungs-virus" style="color: #6f42c1;"></i>
                        <h4>Liver Cirrhosis</h4>
                        <p>Portal hypertension with ascites</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
            </div>
        </div>
    `;

    // Add click handlers for sample cards
    modal.addEventListener('click', function(e) {
        const sampleCard = e.target.closest('.sample-card');
        if (sampleCard) {
            const sampleId = sampleCard.getAttribute('data-sample');
            const sampleData = window.loadUSGAbdomenSample(sampleId);
            if (sampleData) {
                loadUSGSampleIntoForm(sampleData);
                modal.remove();
                UIFeedback.showNotification(`USG Abdomen sample "${sampleData.title}" loaded successfully!`, 'success');
            }
        }
    });

    document.body.appendChild(modal);
}

function loadUSGSampleIntoForm(sampleData) {
    // Fill in the form with USG sample data
    document.getElementById('patient-info').value = `${sampleData.patientInfo.name} | Age: ${sampleData.patientInfo.age} | Gender: ${sampleData.patientInfo.gender}`;
    document.getElementById('clinical-findings').value = sampleData.clinicalFindings;
    document.getElementById('additional-notes').value = `Clinical History: ${sampleData.patientInfo.clinicalHistory}`;

    // Auto-resize textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.style.height = 'auto';
        textarea.style.height = (textarea.scrollHeight) + 'px';
    });
}

function loadSampleIntoForm(sampleReport) {
    // Fill in the form with sample data
    document.getElementById('patient-info').value = `${sampleReport.patientInfo.name} | DOB: ${sampleReport.patientInfo.dob} | MRN: ${sampleReport.patientInfo.mrn}`;
    document.getElementById('clinical-findings').value = sampleReport.clinicalHistory;
    
    // Create a comprehensive findings text from the sample
    let findingsText = '';
    Object.entries(sampleReport.findings).forEach(([section, content]) => {
        findingsText += `${section}: ${content}\n\n`;
    });
    
    document.getElementById('clinical-findings').value = findingsText.trim();
    document.getElementById('additional-notes').value = `Expected impression: ${sampleReport.impression}`;

    // Auto-resize textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.style.height = 'auto';
        textarea.style.height = (textarea.scrollHeight) + 'px';
    });

    UIFeedback.showNotification(`Sample ${KNOWLEDGE_BASE[currentScanType].name} report loaded successfully!`, 'success');
}

function printReport() {
    // Create a printable version
    const reportContent = document.getElementById('report-output').innerHTML;
    const reportMeta = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2>DocAssist - Medical Imaging Report</h2>
            <p><strong>Date:</strong> ${document.getElementById('report-date').textContent}</p>
            <p><strong>Scan Type:</strong> ${document.getElementById('report-scan-type').textContent}</p>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Medical Report - DocAssist</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                h2 { color: #2c3e50; }
                h4 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; }
                .impression { background: #e8f5e8; border-left: 4px solid #27ae60; padding: 15px; margin: 20px 0; }
                .impression h4 { color: #27ae60; border: none; }
                p { margin-bottom: 10px; }
                @media print {
                    body { margin: 0; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            ${reportMeta}
            ${reportContent}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function copyReport() {
    const reportContent = document.getElementById('report-output');
    
    // Create a text version of the report
    let textReport = `DocAssist - Medical Imaging Report\n`;
    textReport += `Date: ${document.getElementById('report-date').textContent}\n`;
    textReport += `Scan Type: ${document.getElementById('report-scan-type').textContent}\n\n`;
    
    // Extract text content from HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = reportContent.innerHTML;
    
    // Remove HTML tags and get clean text
    textReport += tempDiv.textContent || tempDiv.innerText || '';
    
    // Copy to clipboard
    navigator.clipboard.writeText(textReport).then(() => {
        // Show success feedback
        const copyBtn = document.querySelector('.copy-btn');
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyBtn.style.background = '#27ae60';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.background = '#17a2b8';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy report:', err);
        alert('Failed to copy report to clipboard. Please try again.');
    });
}

function newReport() {
    const confirmNew = confirm('Are you sure you want to start a new report? Current progress will be lost.');
    
    if (confirmNew) {
        // Reset everything
        currentScanType = null;
        currentReportData = null;
        
        // Hide all sections except scan selection
        document.querySelector('.scan-selection').style.display = 'block';
        document.querySelector('.input-section').style.display = 'none';
        document.querySelector('.report-section').style.display = 'none';
        
        // Clear selections and inputs
        const scanCards = document.querySelectorAll('.scan-card');
        scanCards.forEach(card => card.classList.remove('selected'));
        clearInputs();
        
        // Scroll to top
        document.querySelector('.scan-selection').scrollIntoView({ behavior: 'smooth' });
    }
}

// Utility Functions
function setCurrentDate() {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const reportDateElement = document.getElementById('report-date');
    if (reportDateElement) {
        reportDateElement.textContent = dateString;
    }
}

// Auto-resize textareas
document.addEventListener('DOMContentLoaded', function() {
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl+Enter to generate report
    if (e.ctrlKey && e.key === 'Enter') {
        const generateBtn = document.querySelector('.generate-btn');
        if (generateBtn && generateBtn.style.display !== 'none' && !generateBtn.disabled) {
            generateReport();
        }
    }
    
    // Esc to go back
    if (e.key === 'Escape') {
        const inputSection = document.querySelector('.input-section');
        const reportSection = document.querySelector('.report-section');
        
        if (reportSection.style.display !== 'none') {
            // Go back to input from report
            reportSection.style.display = 'none';
            inputSection.style.display = 'block';
        } else if (inputSection.style.display !== 'none') {
            // Go back to scan selection from input
            changeScantType();
        }
    }
});

// Add smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';
