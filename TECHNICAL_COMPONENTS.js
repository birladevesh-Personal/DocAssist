// DocAssist Technical Component Map
// This file provides a code-level view of how components interact

const COMPONENT_ARCHITECTURE = {
    
    // ═══════════════════════════════════════════════════════════════════════════════════
    // PRESENTATION LAYER COMPONENTS
    // ═══════════════════════════════════════════════════════════════════════════════════
    
    "presentation_layer": {
        "files": ["index.html", "styles.css"],
        "responsibilities": [
            "User interface rendering",
            "Responsive design implementation", 
            "Accessibility compliance",
            "Medical theme styling",
            "Print layout optimization"
        ],
        "key_components": {
            "scan_selection": {
                "element": ".scan-grid .scan-card",
                "events": ["click", "hover", "focus"],
                "state_changes": ["selected", "disabled"],
                "interactions": ["app.js:selectScanType()"]
            },
            "input_forms": {
                "elements": ["#patient-info", "#clinical-findings", "#additional-notes"],
                "validation": ["required", "maxlength", "pattern"],
                "events": ["input", "blur", "keydown"],
                "interactions": ["app.js:validateInput()", "enhanced-ui.js:showFeedback()"]
            },
            "report_display": {
                "element": ".report-container",
                "dynamic_content": true,
                "interactions": ["app.js:displayReport()", "word-generator.js:formatContent()"]
            },
            "action_buttons": {
                "elements": [".generate-btn", ".word-btn", ".print-btn", ".copy-btn"],
                "states": ["loading", "success", "error"],
                "interactions": ["app.js:*", "enhanced-ui.js:showLoader()"]
            }
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════════════
    // APPLICATION LOGIC LAYER
    // ═══════════════════════════════════════════════════════════════════════════════════
    
    "application_layer": {
        "core_app": {
            "file": "app.js",
            "classes": [],
            "functions": [
                "initializeScanSelection()",
                "selectScanType(scanType)",
                "showInputSection(scanType)", 
                "generateReport()",
                "displayReport(report)",
                "downloadWordReport()",
                "loadSampleReport()",
                "printReport()",
                "copyReport()",
                "newReport()"
            ],
            "global_variables": [
                "currentScanType",
                "currentReportData", 
                "wordGenerator"
            ],
            "event_handlers": [
                "DOMContentLoaded",
                "click events on buttons",
                "form submissions",
                "keyboard shortcuts"
            ],
            "dependencies": [
                "knowledge-base.js:processFindings()",
                "word-generator.js:WordDocumentGenerator",
                "enhanced-ui.js:UIFeedback",
                "sample-data.js:SAMPLE_REPORTS"
            ]
        },
        
        "enhanced_ui": {
            "file": "enhanced-ui.js", 
            "classes": [
                "UIFeedback",
                "ErrorHandler", 
                "EnhancedWordGenerator",
                "ProgressIndicator",
                "ReportValidator"
            ],
            "key_methods": {
                "UIFeedback": [
                    "showNotification(message, type, duration)",
                    "showLoader(element, text)",
                    "hideLoader(element)",
                    "showSuccessButton(element, message)"
                ],
                "ProgressIndicator": [
                    "show(message)",
                    "updateMessage(message)", 
                    "hide()"
                ],
                "ReportValidator": [
                    "validateInput(patientInfo, findings, notes)",
                    "validateReportData(reportData)"
                ]
            },
            "interactions": [
                "DOM manipulation for notifications",
                "CSS class management",
                "Timer management for auto-hide"
            ]
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════════════
    // KNOWLEDGE BASE & AI LAYER  
    // ═══════════════════════════════════════════════════════════════════════════════════
    
    "knowledge_layer": {
        "knowledge_base": {
            "file": "knowledge-base.js",
            "data_structures": {
                "KNOWLEDGE_BASE": {
                    "structure": "scanType -> { name, template: { technique, sections, commonFindings } }",
                    "scan_types": ["mri-knee", "mri-brain", "mri-ankle", "usg-abdomen"],
                    "sections_per_type": {
                        "mri-knee": ["Bones and Bone Marrow", "Menisci", "Cruciate Ligaments", "Collateral Ligaments", "Cartilage", "Joint Effusion", "Soft Tissues"],
                        "mri-brain": ["Brain Parenchyma", "Ventricular System", "Extra-axial Spaces", "Vascular Structures", "Skull and Scalp", "Orbits and Paranasal Sinuses"]
                    }
                }
            },
            "ai_functions": [
                "processFindings(scanType, patientInfo, clinicalFindings, additionalNotes)",
                "generateSectionContent(section, findings, commonFindings)",
                "generateImpression(scanType, findings, generatedFindings)"
            ],
            "algorithms": {
                "text_analysis": "Keyword matching with medical term recognition",
                "pattern_recognition": "Clinical finding patterns to template mapping", 
                "impression_generation": "Multi-factor analysis for clinical conclusions"
            }
        },
        
        "sample_templates": {
            "file": "report-templates.js",
            "data_structures": {
                "SAMPLE_REPORTS": {
                    "mri-knee": {
                        "sample1": "Normal study template",
                        "sample2": "ACL tear with bone contusion", 
                        "sample3": "Degenerative changes"
                    }
                },
                "WORD_TEMPLATE_STRUCTURE": "Defines Word document section formatting"
            }
        },
        
        "sample_data": {
            "file": "sample-data.js",
            "data_structures": {
                "SAMPLE_CASES": "Test cases for each scan type with expected outcomes"
            },
            "functions": [
                "loadSampleCase(scanType)"
            ]
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════════════
    // EXPORT & DOCUMENT SERVICES
    // ═══════════════════════════════════════════════════════════════════════════════════
    
    "export_layer": {
        "word_generator": {
            "file": "word-generator.js",
            "classes": ["WordDocumentGenerator"],
            "dependencies": ["docx.js library from CDN"],
            "key_methods": [
                "loadDocxLibrary()",
                "generateMedicalReport(reportData, scanType)",
                "downloadWordDocument(doc, filename)",
                "getReportTitle(scanType)",
                "generateFilename(scanType, patientName, studyDate)",
                "waitForDocx()"
            ],
            "document_structure": [
                "Header with medical title",
                "Patient information table", 
                "Clinical history section",
                "Technique description",
                "Findings by anatomical section",
                "Impression with highlighting",
                "Electronic signature block"
            ],
            "output_format": ".docx (Microsoft Word 2007+)",
            "compatibility": ["Microsoft Word", "LibreOffice", "Google Docs"]
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════════════
    // EXTERNAL DEPENDENCIES & INTEGRATIONS
    // ═══════════════════════════════════════════════════════════════════════════════════
    
    "external_dependencies": {
        "cdn_libraries": {
            "docx_js": {
                "version": "8.2.2",
                "url": "https://unpkg.com/docx@8.2.2/build/index.js",
                "purpose": "Client-side Word document generation",
                "api_usage": ["Document", "Packer", "Paragraph", "TextRun", "Table", "TableRow", "TableCell"]
            },
            "font_awesome": {
                "version": "6.0.0", 
                "url": "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css",
                "purpose": "Medical and UI icons"
            }
        },
        
        "browser_apis": {
            "file_api": ["Blob", "URL.createObjectURL", "URL.revokeObjectURL"],
            "download_api": ["HTMLAnchorElement.download", "click() method"],
            "clipboard_api": ["navigator.clipboard.writeText()"],
            "storage_api": ["localStorage", "sessionStorage"],
            "print_api": ["window.print()", "window.open() for print preview"]
        }
    }
};

// ═══════════════════════════════════════════════════════════════════════════════════
// COMPONENT INTERACTION FLOW
// ═══════════════════════════════════════════════════════════════════════════════════

const INTERACTION_FLOW = {
    
    "user_selects_scan": {
        "trigger": "User clicks scan card",
        "flow": [
            "DOM event listener in app.js",
            "selectScanType(scanType) called",
            "currentScanType global variable updated",
            "UI state changes (card selection highlighting)",
            "showInputSection(scanType) called",
            "DOM manipulation to show input form",
            "Scroll animation to input section"
        ],
        "components_involved": ["index.html", "styles.css", "app.js"]
    },

    "user_loads_sample": {
        "trigger": "User clicks 'Load Sample Report'",
        "flow": [
            "loadSampleReport() in app.js called",
            "Check currentScanType exists",
            "Access SAMPLE_REPORTS[currentScanType] from report-templates.js",
            "Populate form fields with sample data",
            "Auto-resize textareas",
            "Show success notification via UIFeedback"
        ],
        "components_involved": ["app.js", "report-templates.js", "enhanced-ui.js"]
    },

    "user_generates_report": {
        "trigger": "User clicks 'Generate Report'",
        "flow": [
            "generateReport() in app.js called",
            "Input validation via ReportValidator",
            "Show progress indicator",
            "Call processFindings() from knowledge-base.js",
            "AI processes input text and matches templates",
            "Generated report data returned",
            "displayReport() called to show results",
            "currentReportData stored for Word export",
            "Success notification shown"
        ],
        "components_involved": ["app.js", "enhanced-ui.js", "knowledge-base.js"]
    },

    "user_downloads_word": {
        "trigger": "User clicks 'Download Word'",
        "flow": [
            "downloadWordReport() in app.js called",
            "Check currentReportData exists",
            "Show progress indicator",
            "wordGenerator.generateMedicalReport() called",
            "docx.js library creates Word document structure",
            "Medical formatting applied",
            "generateFilename() creates appropriate filename",
            "downloadWordDocument() triggers browser download",
            "Success notification and button feedback"
        ],
        "components_involved": ["app.js", "word-generator.js", "enhanced-ui.js", "docx.js (external)"]
    }
};

// ═══════════════════════════════════════════════════════════════════════════════════
// DATA FLOW MAPPING
// ═══════════════════════════════════════════════════════════════════════════════════

const DATA_FLOW = {
    
    "clinical_input_processing": {
        "input": "User clinical findings text",
        "processing_steps": [
            "Text normalization (toLowerCase, trim)",
            "Keyword extraction and matching",
            "Medical term recognition", 
            "Pattern matching against knowledge base",
            "Section-specific content generation",
            "Impression synthesis from findings",
            "Quality validation and error checking"
        ],
        "output": "Structured medical report object",
        "components": ["knowledge-base.js AI functions"]
    },

    "word_document_generation": {
        "input": "Structured report data object",
        "processing_steps": [
            "Medical template selection",
            "Document structure creation",
            "Header and patient info formatting",
            "Section-by-section content insertion",
            "Medical styling application",
            "Table and paragraph formatting",
            "Impression highlighting",
            "Binary document generation",
            "Browser download trigger"
        ],
        "output": "Downloadable .docx file",
        "components": ["word-generator.js", "docx.js library"]
    }
};

// Export for documentation purposes
window.COMPONENT_ARCHITECTURE = COMPONENT_ARCHITECTURE;
window.INTERACTION_FLOW = INTERACTION_FLOW; 
window.DATA_FLOW = DATA_FLOW;
