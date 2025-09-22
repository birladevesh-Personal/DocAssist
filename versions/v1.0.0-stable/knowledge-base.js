// Knowledge Base for Medical Imaging Templates
const KNOWLEDGE_BASE = {
    'mri-knee': {
        name: 'MRI - Knee',
        template: {
            technique: 'MRI KNEE EXAMINATION\n\nTechnique: Multiplanar, multisequence MRI examination of the knee was performed using standard protocols including T1-weighted, T2-weighted, STIR, and proton density sequences in sagittal, coronal, and axial planes.',
            
            sections: [
                'Bones and Bone Marrow',
                'Menisci',
                'Cruciate Ligaments',
                'Collateral Ligaments', 
                'Cartilage',
                'Joint Effusion',
                'Soft Tissues'
            ],
            
            commonFindings: {
                'Bones and Bone Marrow': [
                    'No acute fracture or bone marrow edema',
                    'Mild degenerative changes',
                    'Bone marrow edema pattern',
                    'Subchondral cysts',
                    'Osteophyte formation'
                ],
                'Menisci': [
                    'Medial and lateral menisci appear intact',
                    'Degenerative tear of medial meniscus',
                    'Complex tear of lateral meniscus',
                    'Meniscal extrusion',
                    'Discoid lateral meniscus'
                ],
                'Cruciate Ligaments': [
                    'ACL and PCL appear intact',
                    'Complete ACL tear',
                    'Partial ACL tear',
                    'PCL injury',
                    'Chronic ACL deficiency'
                ],
                'Collateral Ligaments': [
                    'MCL and LCL appear intact',
                    'MCL sprain/tear',
                    'LCL injury',
                    'Chronic ligamentous laxity'
                ],
                'Cartilage': [
                    'Articular cartilage appears preserved',
                    'Mild cartilage thinning',
                    'Moderate chondromalacia',
                    'Full-thickness cartilage defect',
                    'Osteochondral lesion'
                ],
                'Joint Effusion': [
                    'No significant joint effusion',
                    'Small joint effusion',
                    'Moderate joint effusion',
                    'Large joint effusion'
                ],
                'Soft Tissues': [
                    'Soft tissues appear unremarkable',
                    'Mild soft tissue swelling',
                    'Popliteal cyst',
                    'Soft tissue mass'
                ]
            }
        }
    },

    'mri-brain': {
        name: 'MRI - Brain',
        template: {
            technique: 'MRI BRAIN EXAMINATION\n\nTechnique: Multiplanar, multisequence MRI examination of the brain was performed using standard protocols including T1-weighted, T2-weighted, FLAIR, DWI, and T1-weighted post-contrast sequences in axial, sagittal, and coronal planes.',
            
            sections: [
                'Brain Parenchyma',
                'Ventricular System',
                'Extra-axial Spaces',
                'Vascular Structures',
                'Skull and Scalp',
                'Orbits and Paranasal Sinuses'
            ],
            
            commonFindings: {
                'Brain Parenchyma': [
                    'No acute infarct or hemorrhage',
                    'Age-related white matter changes',
                    'Small vessel ischemic changes',
                    'Focal cortical atrophy',
                    'Microhemorrhages',
                    'Mass lesion'
                ],
                'Ventricular System': [
                    'Ventricular system is normal in size and configuration',
                    'Mild ventricular dilatation',
                    'Hydrocephalus',
                    'Periventricular hyperintensities'
                ],
                'Extra-axial Spaces': [
                    'No extra-axial fluid collection',
                    'Mild cerebral atrophy',
                    'Subdural collection',
                    'Subarachnoid hemorrhage'
                ],
                'Vascular Structures': [
                    'Major intracranial vessels appear patent',
                    'Flow void in major vessels preserved',
                    'Vascular malformation',
                    'Aneurysm'
                ],
                'Skull and Scalp': [
                    'Skull and scalp appear unremarkable',
                    'Scalp hematoma',
                    'Skull fracture',
                    'Soft tissue swelling'
                ],
                'Orbits and Paranasal Sinuses': [
                    'Orbits and visualized paranasal sinuses appear unremarkable',
                    'Mucosal thickening in sinuses',
                    'Orbital mass',
                    'Sinusitis'
                ]
            }
        }
    },

    'mri-ankle': {
        name: 'MRI - Ankle',
        template: {
            technique: 'MRI ANKLE EXAMINATION\n\nTechnique: Multiplanar, multisequence MRI examination of the ankle was performed using standard protocols including T1-weighted, T2-weighted, STIR, and proton density sequences in sagittal, coronal, and axial planes.',
            
            sections: [
                'Bones and Bone Marrow',
                'Tendons',
                'Ligaments',
                'Cartilage',
                'Joint Effusion',
                'Soft Tissues'
            ],
            
            commonFindings: {
                'Bones and Bone Marrow': [
                    'No acute fracture or bone marrow edema',
                    'Stress fracture',
                    'Bone marrow edema pattern',
                    'Osteochondral lesion',
                    'Degenerative changes'
                ],
                'Tendons': [
                    'Achilles tendon appears intact',
                    'Achilles tendinopathy',
                    'Achilles tendon tear',
                    'Peroneal tendon pathology',
                    'Posterior tibial tendon dysfunction',
                    'Flexor hallucis longus tendinopathy'
                ],
                'Ligaments': [
                    'Lateral ligament complex appears intact',
                    'ATFL tear',
                    'CFL injury',
                    'Deltoid ligament injury',
                    'Syndesmotic injury'
                ],
                'Cartilage': [
                    'Articular cartilage appears preserved',
                    'Cartilage thinning',
                    'Osteochondral defect',
                    'Chondromalacia'
                ],
                'Joint Effusion': [
                    'No significant joint effusion',
                    'Small ankle joint effusion',
                    'Moderate joint effusion'
                ],
                'Soft Tissues': [
                    'Soft tissues appear unremarkable',
                    'Soft tissue edema',
                    'Plantar fasciitis',
                    'Tarsal tunnel syndrome'
                ]
            }
        }
    },

    'usg-abdomen': {
        name: 'USG - Abdomen',
        template: {
            technique: 'ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency transducer with standard imaging protocols.',
            
            sections: [
                'Liver',
                'Gallbladder',
                'Pancreas',
                'Spleen',
                'Kidneys',
                'Urinary Bladder',
                'Aorta and IVC',
                'Bowel and Peritoneum'
            ],
            
            commonFindings: {
                'Liver': [
                    'Liver appears normal in size and echotexture',
                    'Hepatomegaly',
                    'Fatty infiltration',
                    'Focal liver lesion',
                    'Cirrhotic changes',
                    'Portal hypertension'
                ],
                'Gallbladder': [
                    'Gallbladder appears normal',
                    'Cholelithiasis',
                    'Gallbladder wall thickening',
                    'Cholecystitis',
                    'Polyp',
                    'Sludge'
                ],
                'Pancreas': [
                    'Pancreas appears normal in visualized portions',
                    'Pancreatic duct dilatation',
                    'Pancreatitis',
                    'Pancreatic mass',
                    'Pancreatic cyst'
                ],
                'Spleen': [
                    'Spleen appears normal in size and echotexture',
                    'Splenomegaly',
                    'Splenic lesion',
                    'Splenic cyst'
                ],
                'Kidneys': [
                    'Both kidneys appear normal in size and echotexture',
                    'Renal calculi',
                    'Hydronephrosis',
                    'Renal cyst',
                    'Renal mass',
                    'Chronic kidney disease'
                ],
                'Urinary Bladder': [
                    'Urinary bladder appears normal',
                    'Bladder wall thickening',
                    'Bladder mass',
                    'Residual urine'
                ],
                'Aorta and IVC': [
                    'Aorta and IVC appear normal',
                    'Aortic aneurysm',
                    'IVC dilatation'
                ],
                'Bowel and Peritoneum': [
                    'No significant bowel abnormality detected',
                    'Bowel wall thickening',
                    'Free fluid',
                    'Ascites',
                    'Lymphadenopathy'
                ]
            }
        }
    }
};

// AI Processing Functions
function processFindings(scanType, patientInfo, clinicalFindings, additionalNotes) {
    const knowledgeBase = KNOWLEDGE_BASE[scanType];
    if (!knowledgeBase) {
        throw new Error('Invalid scan type');
    }

    // Simulate AI processing with keyword matching and template generation
    const findings = clinicalFindings.toLowerCase();
    const generated = {};
    
    // Process each section
    knowledgeBase.template.sections.forEach(section => {
        generated[section] = generateSectionContent(section, findings, knowledgeBase.template.commonFindings[section]);
    });

    // Generate impression based on findings
    const impression = generateImpression(scanType, findings, generated);

    return {
        technique: knowledgeBase.template.technique,
        findings: generated,
        impression: impression,
        scanType: knowledgeBase.name
    };
}

function generateSectionContent(section, findings, commonFindings) {
    const sectionKey = section.toLowerCase();
    let content = '';
    
    // Keywords for different pathologies
    const keywords = {
        'normal': ['normal', 'unremarkable', 'intact', 'preserved', 'no abnormality'],
        'tear': ['tear', 'rupture', 'discontinuity', 'disruption'],
        'edema': ['edema', 'swelling', 'fluid', 'inflammation'],
        'degeneration': ['degeneration', 'wear', 'arthritis', 'degenerative'],
        'mass': ['mass', 'lesion', 'tumor', 'growth'],
        'fracture': ['fracture', 'break', 'crack', 'broken'],
        'effusion': ['effusion', 'fluid', 'collection'],
        'cyst': ['cyst', 'cystic'],
        'calculi': ['stone', 'calculi', 'calcification'],
        'thickening': ['thickening', 'thick', 'wall thickening']
    };

    // Check for specific pathology keywords
    let foundPathology = false;
    
    for (const [pathType, pathKeywords] of Object.entries(keywords)) {
        if (pathKeywords.some(keyword => findings.includes(keyword))) {
            // Find relevant common findings
            const relevantFindings = commonFindings.filter(finding => 
                pathKeywords.some(keyword => finding.toLowerCase().includes(keyword))
            );
            
            if (relevantFindings.length > 0) {
                content = relevantFindings[0];
                foundPathology = true;
                break;
            }
        }
    }
    
    // If no specific pathology found, use normal findings
    if (!foundPathology) {
        const normalFindings = commonFindings.filter(finding => 
            keywords.normal.some(keyword => finding.toLowerCase().includes(keyword))
        );
        content = normalFindings.length > 0 ? normalFindings[0] : commonFindings[0];
    }

    return content;
}

function generateImpression(scanType, findings, generatedFindings) {
    const impressions = {
        'mri-knee': {
            normal: 'Normal MRI appearance of the knee joint.',
            abnormal: [
                'Degenerative changes of the knee joint.',
                'Meniscal pathology.',
                'Ligamentous injury.',
                'Cartilage abnormality.',
                'Bone marrow edema pattern.',
                'Joint effusion.'
            ]
        },
        'mri-brain': {
            normal: 'Normal MRI appearance of the brain.',
            abnormal: [
                'Age-related changes.',
                'Small vessel ischemic disease.',
                'Mild cerebral atrophy.',
                'White matter changes.',
                'Vascular abnormality.',
                'Mass effect.'
            ]
        },
        'mri-ankle': {
            normal: 'Normal MRI appearance of the ankle joint.',
            abnormal: [
                'Tendon pathology.',
                'Ligamentous injury.',
                'Bone marrow edema.',
                'Cartilage abnormality.',
                'Soft tissue changes.'
            ]
        },
        'usg-abdomen': {
            normal: 'Normal ultrasound appearance of the abdomen.',
            abnormal: [
                'Hepatic abnormality.',
                'Gallbladder pathology.',
                'Renal abnormality.',
                'Pancreatic changes.',
                'Splenic abnormality.',
                'Free fluid.',
                'Mass lesion.'
            ]
        }
    };

    const scanImpressions = impressions[scanType];
    if (!scanImpressions) return 'Unable to generate impression.';

    // Check if findings suggest abnormality
    const abnormalKeywords = ['tear', 'rupture', 'fracture', 'mass', 'lesion', 'edema', 'swelling', 
                             'thickening', 'degeneration', 'abnormal', 'pathology', 'inflammation'];
    
    const hasAbnormality = abnormalKeywords.some(keyword => findings.includes(keyword));
    
    if (!hasAbnormality) {
        return scanImpressions.normal;
    }

    // Generate specific impression based on findings
    const relevantImpressions = [];
    
    // Check each section for abnormalities
    Object.entries(generatedFindings).forEach(([section, content]) => {
        if (abnormalKeywords.some(keyword => content.toLowerCase().includes(keyword))) {
            // Map sections to impression categories
            const sectionMap = {
                'mri-knee': {
                    'Menisci': 'Meniscal pathology.',
                    'Cruciate Ligaments': 'Ligamentous injury.',
                    'Collateral Ligaments': 'Ligamentous injury.',
                    'Cartilage': 'Cartilage abnormality.',
                    'Bones and Bone Marrow': 'Bone marrow edema pattern.',
                    'Joint Effusion': 'Joint effusion.'
                },
                'mri-brain': {
                    'Brain Parenchyma': 'Parenchymal changes.',
                    'Ventricular System': 'Ventricular abnormality.',
                    'Vascular Structures': 'Vascular abnormality.'
                },
                'mri-ankle': {
                    'Tendons': 'Tendon pathology.',
                    'Ligaments': 'Ligamentous injury.',
                    'Bones and Bone Marrow': 'Bone marrow edema.'
                },
                'usg-abdomen': {
                    'Liver': 'Hepatic abnormality.',
                    'Gallbladder': 'Gallbladder pathology.',
                    'Kidneys': 'Renal abnormality.',
                    'Pancreas': 'Pancreatic changes.'
                }
            };
            
            const sectionImpressions = sectionMap[scanType];
            if (sectionImpressions && sectionImpressions[section]) {
                if (!relevantImpressions.includes(sectionImpressions[section])) {
                    relevantImpressions.push(sectionImpressions[section]);
                }
            }
        }
    });

    if (relevantImpressions.length > 0) {
        return relevantImpressions.join(' ');
    }

    // Fallback to general abnormal impressions
    return scanImpressions.abnormal[0];
}

// Export for use in main app
window.KNOWLEDGE_BASE = KNOWLEDGE_BASE;
window.processFindings = processFindings;
