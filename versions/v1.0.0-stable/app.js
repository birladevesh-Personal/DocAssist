// DocAssist Main Application Logic
let currentScanType = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeScanSelection();
    setCurrentDate();
});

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

// Report Generation
function generateReport() {
    const patientInfo = document.getElementById('patient-info').value.trim();
    const clinicalFindings = document.getElementById('clinical-findings').value.trim();
    const additionalNotes = document.getElementById('additional-notes').value.trim();
    
    // Validation
    if (!clinicalFindings) {
        alert('Please enter clinical findings to generate a report.');
        document.getElementById('clinical-findings').focus();
        return;
    }
    
    if (!currentScanType) {
        alert('Please select a scan type first.');
        return;
    }
    
    // Show loading state
    const generateBtn = document.querySelector('.generate-btn');
    const originalHTML = generateBtn.innerHTML;
    generateBtn.innerHTML = '<div class="loading"></div> Generating Report...';
    generateBtn.disabled = true;
    
    // Simulate AI processing delay
    setTimeout(() => {
        try {
            // Process the findings using AI/template matching
            const report = processFindings(currentScanType, patientInfo, clinicalFindings, additionalNotes);
            
            // Display the generated report
            displayReport(report);
            
            // Reset button
            generateBtn.innerHTML = originalHTML;
            generateBtn.disabled = false;
            
        } catch (error) {
            console.error('Error generating report:', error);
            alert('Error generating report. Please try again.');
            
            // Reset button
            generateBtn.innerHTML = originalHTML;
            generateBtn.disabled = false;
        }
    }, 2000); // 2-second delay to simulate processing
}

function displayReport(report) {
    const inputSection = document.querySelector('.input-section');
    const reportSection = document.querySelector('.report-section');
    const reportOutput = document.getElementById('report-output');
    const reportScanType = document.getElementById('report-scan-type');
    
    // Update report meta information
    reportScanType.textContent = report.scanType;
    
    // Generate report HTML
    let reportHTML = `
        <div class="report-technique">
            <h4>Technique</h4>
            <p>${report.technique}</p>
        </div>
        
        <div class="report-findings">
            <h4>Findings</h4>
    `;
    
    // Add findings sections
    Object.entries(report.findings).forEach(([section, content]) => {
        reportHTML += `
            <p><strong>${section}:</strong> ${content}</p>
        `;
    });
    
    reportHTML += `
        </div>
        
        <div class="impression">
            <h4>Impression</h4>
            <p>${report.impression}</p>
        </div>
    `;
    
    reportOutput.innerHTML = reportHTML;
    
    // Hide input section and show report
    inputSection.style.display = 'none';
    reportSection.style.display = 'block';
    reportSection.classList.add('fade-in');
    
    // Scroll to report
    reportSection.scrollIntoView({ behavior: 'smooth' });
}

// Report Actions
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
