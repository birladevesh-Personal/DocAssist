// Sample Clinical Cases for Testing DocAssist

const SAMPLE_CASES = {
    'mri-knee': [
        {
            patientInfo: "45-year-old male athlete, soccer player",
            clinicalFindings: "Patient reports knee pain and swelling after pivoting injury during soccer match. Physical examination shows joint effusion and positive Lachman test. Unable to bear full weight.",
            additionalNotes: "Previous MRI 2 years ago was normal. Patient is concerned about return to sports.",
            expectedSections: ["ACL tear", "joint effusion", "bone marrow edema"]
        },
        {
            patientInfo: "62-year-old female, osteoarthritis",
            clinicalFindings: "Chronic knee pain, morning stiffness, crepitus on movement. Degenerative changes visible on plain radiographs. Cartilage thinning and osteophyte formation noted.",
            additionalNotes: "Patient considering total knee replacement surgery.",
            expectedSections: ["degenerative changes", "cartilage abnormality", "osteophytes"]
        }
    ],

    'mri-brain': [
        {
            patientInfo: "28-year-old female, headaches",
            clinicalFindings: "Chronic headaches for 6 months, no focal neurological deficits. Normal neurological examination. Patient reports photophobia and nausea with headaches.",
            additionalNotes: "Family history of migraine. No recent trauma.",
            expectedSections: ["normal brain", "no acute findings"]
        },
        {
            patientInfo: "78-year-old male, memory loss",
            clinicalFindings: "Progressive memory loss over 2 years. Mild cognitive impairment on testing. Brain atrophy evident on imaging. White matter hyperintensities noted on FLAIR sequences.",
            additionalNotes: "Family history of dementia. Patient lives independently but requires some assistance.",
            expectedSections: ["cerebral atrophy", "white matter changes", "age-related changes"]
        }
    ],

    'mri-ankle': [
        {
            patientInfo: "25-year-old basketball player",
            clinicalFindings: "Acute ankle injury during basketball game with inversion mechanism. Significant swelling and pain over lateral ankle. Unable to bear weight. Tender over ATFL.",
            additionalNotes: "Previous ankle sprains on same side. Concerned about chronic instability.",
            expectedSections: ["ATFL tear", "lateral ligament injury", "soft tissue edema"]
        },
        {
            patientInfo: "52-year-old runner",
            clinicalFindings: "Chronic posterior ankle pain, worse with push-off during running. Achilles tendon appears thickened on examination. Patient reports morning stiffness.",
            additionalNotes: "Avid runner, 50+ miles per week. No recent acute injury.",
            expectedSections: ["Achilles tendinopathy", "tendon thickening"]
        }
    ],

    'usg-abdomen': [
        {
            patientInfo: "48-year-old female, right upper quadrant pain",
            clinicalFindings: "Episodic right upper quadrant pain, especially after fatty meals. Gallbladder wall thickening noted. Multiple echogenic foci with posterior shadowing in gallbladder.",
            additionalNotes: "Patient has diabetes and obesity. Pain worsens with deep inspiration.",
            expectedSections: ["cholelithiasis", "gallbladder wall thickening", "cholecystitis"]
        },
        {
            patientInfo: "55-year-old male, elevated liver enzymes",
            clinicalFindings: "Elevated ALT and AST on routine blood work. Liver appears enlarged with increased echogenicity throughout. No focal lesions identified. Portal vein appears normal.",
            additionalNotes: "History of alcohol use, patient reports fatigue and mild weight gain.",
            expectedSections: ["hepatomegaly", "fatty infiltration", "elevated liver enzymes"]
        }
    ]
};

// Function to load sample case
function loadSampleCase(scanType) {
    const cases = SAMPLE_CASES[scanType];
    if (!cases || cases.length === 0) {
        alert('No sample cases available for this scan type.');
        return;
    }

    // Select first case as example
    const sampleCase = cases[0];
    
    // Fill in the form fields
    document.getElementById('patient-info').value = sampleCase.patientInfo;
    document.getElementById('clinical-findings').value = sampleCase.clinicalFindings;
    document.getElementById('additional-notes').value = sampleCase.additionalNotes;
    
    // Auto-resize textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.style.height = 'auto';
        textarea.style.height = (textarea.scrollHeight) + 'px';
    });
    
    alert('Sample case loaded! You can now generate a report or modify the findings.');
}

// Add sample case button to UI
document.addEventListener('DOMContentLoaded', function() {
    // Add sample button after a delay to ensure DOM is ready
    setTimeout(() => {
        const generateBtn = document.querySelector('.generate-btn');
        if (generateBtn) {
            const sampleBtn = document.createElement('button');
            sampleBtn.className = 'action-btn sample-btn';
            sampleBtn.innerHTML = '<i class="fas fa-flask"></i> Load Sample Case';
            sampleBtn.style.background = '#6f42c1';
            sampleBtn.style.color = 'white';
            sampleBtn.style.marginLeft = '1rem';
            
            sampleBtn.onclick = function() {
                if (currentScanType) {
                    loadSampleCase(currentScanType);
                } else {
                    alert('Please select a scan type first.');
                }
            };
            
            generateBtn.parentNode.appendChild(sampleBtn);
        }
    }, 100);
});

// Export for global access
window.SAMPLE_CASES = SAMPLE_CASES;
window.loadSampleCase = loadSampleCase;
