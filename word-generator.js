// Word Document Generator for DocAssist
// Uses docx.js library for client-side Word document generation

class WordDocumentGenerator {
    constructor() {
        this.loadDocxLibrary();
    }

    async loadDocxLibrary() {
        // Load docx library from CDN
        if (!window.docx) {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/docx@8.2.2/build/index.js';
            script.onload = () => {
                console.log('Docx library loaded successfully');
            };
            document.head.appendChild(script);
        }
    }

    async generateMedicalReport(reportData, scanType) {
        // Wait for library to load
        await this.waitForDocx();

        const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, HeadingLevel, AlignmentType, WidthType } = window.docx;

        // Create document sections
        const sections = [];

        // Header
        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: this.getReportTitle(scanType),
                        bold: true,
                        size: 32,
                    }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
            })
        );

        // Patient Information Table
        const patientTable = new Table({
            width: {
                size: 100,
                type: WidthType.PERCENTAGE,
            },
            rows: [
                new TableRow({
                    children: [
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: "Patient Name:", bold: true })] })],
                            width: { size: 30, type: WidthType.PERCENTAGE },
                        }),
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: reportData.patientName || "[Patient Name]" })] })],
                            width: { size: 70, type: WidthType.PERCENTAGE },
                        }),
                    ],
                }),
                new TableRow({
                    children: [
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: "Date of Birth:", bold: true })] })],
                        }),
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: reportData.dob || "[Date of Birth]" })] })],
                        }),
                    ],
                }),
                new TableRow({
                    children: [
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: "Medical Record #:", bold: true })] })],
                        }),
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: reportData.mrn || "[Medical Record Number]" })] })],
                        }),
                    ],
                }),
                new TableRow({
                    children: [
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: "Study Date:", bold: true })] })],
                        }),
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: reportData.studyDate || new Date().toLocaleDateString() })] })],
                        }),
                    ],
                }),
                new TableRow({
                    children: [
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: "Referring Physician:", bold: true })] })],
                        }),
                        new TableCell({
                            children: [new Paragraph({ children: [new TextRun({ text: reportData.referringPhysician || "[Referring Physician]" })] })],
                        }),
                    ],
                }),
            ],
        });

        sections.push(patientTable);
        sections.push(new Paragraph({ text: "", spacing: { after: 300 } }));

        // Clinical History
        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "CLINICAL HISTORY",
                        bold: true,
                        size: 24,
                    }),
                ],
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 200 },
            })
        );

        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: reportData.clinicalHistory || "Clinical history to be provided.",
                    }),
                ],
                spacing: { after: 300 },
            })
        );

        // Technique
        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "TECHNIQUE",
                        bold: true,
                        size: 24,
                    }),
                ],
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 200 },
            })
        );

        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: reportData.technique,
                    }),
                ],
                spacing: { after: 300 },
            })
        );

        // Findings
        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "FINDINGS",
                        bold: true,
                        size: 24,
                    }),
                ],
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 200 },
            })
        );

        // Add each finding section
        Object.entries(reportData.findings).forEach(([section, content]) => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: `${section}: `,
                            bold: true,
                        }),
                        new TextRun({
                            text: content,
                        }),
                    ],
                    spacing: { after: 200 },
                })
            );
        });

        // Impression
        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "IMPRESSION",
                        bold: true,
                        size: 24,
                    }),
                ],
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                style: "impression",
            })
        );

        // Handle multi-line impressions
        const impressionLines = reportData.impression.split('\n');
        impressionLines.forEach((line, index) => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: line,
                            bold: index === 0, // First line bold
                        }),
                    ],
                    spacing: { after: 100 },
                })
            );
        });

        // Signature section
        sections.push(
            new Paragraph({
                text: "",
                spacing: { before: 400, after: 200 },
            })
        );

        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: "Electronically signed by: [Radiologist Name]",
                        italics: true,
                    }),
                ],
                spacing: { after: 100 },
            })
        );

        sections.push(
            new Paragraph({
                children: [
                    new TextRun({
                        text: `Report Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
                        italics: true,
                    }),
                ],
            })
        );

        // Create document
        const doc = new Document({
            sections: [
                {
                    properties: {},
                    children: sections,
                },
            ],
            styles: {
                paragraphStyles: [
                    {
                        id: "impression",
                        name: "Impression",
                        basedOn: "Normal",
                        next: "Normal",
                        run: {
                            color: "2E86C1",
                        },
                        paragraph: {
                            spacing: {
                                before: 200,
                                after: 200,
                            },
                        },
                    },
                ],
            },
        });

        return doc;
    }

    async downloadWordDocument(doc, filename) {
        const { Packer } = window.docx;
        
        try {
            // Generate document
            const buffer = await Packer.toBuffer(doc);
            
            // Create download
            const blob = new Blob([buffer], { 
                type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
            });
            
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            return true;
        } catch (error) {
            console.error('Error generating Word document:', error);
            throw error;
        }
    }

    getReportTitle(scanType) {
        const titles = {
            'mri-knee': 'MAGNETIC RESONANCE IMAGING\nKNEE EXAMINATION',
            'mri-brain': 'MAGNETIC RESONANCE IMAGING\nBRAIN EXAMINATION',
            'mri-ankle': 'MAGNETIC RESONANCE IMAGING\nANKLE EXAMINATION',
            'usg-abdomen': 'ULTRASOUND EXAMINATION\nABDOMEN'
        };
        
        return titles[scanType] || 'MEDICAL IMAGING REPORT';
    }

    async waitForDocx() {
        return new Promise((resolve) => {
            const check = () => {
                if (window.docx) {
                    resolve();
                } else {
                    setTimeout(check, 100);
                }
            };
            check();
        });
    }

    // Generate filename based on report data
    generateFilename(scanType, patientName, studyDate) {
        const scanName = scanType.toUpperCase().replace('-', '_');
        const patientPart = patientName ? 
            patientName.replace(/[^a-zA-Z0-9]/g, '').substring(0, 10) : 
            'PATIENT';
        const datePart = studyDate ? 
            studyDate.replace(/[^0-9]/g, '') : 
            new Date().toISOString().slice(0, 10).replace(/-/g, '');
        
        return `${scanName}_${patientPart}_${datePart}.docx`;
    }
}

// Export for use in main application
window.WordDocumentGenerator = WordDocumentGenerator;
