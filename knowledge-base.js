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
            technique: 'ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: [Clinical indication will be inserted here]',
            
            sections: [
                'Liver',
                'Gallbladder and Biliary Tree',
                'Pancreas',
                'Spleen',
                'Kidneys and Adrenals',
                'Urinary Bladder',
                'Aorta and IVC',
                'Bowel and Peritoneum',
                'Pelvis (if applicable)'
            ],
            
            commonFindings: {
                'Liver': {
                    normal: [
                        'The liver demonstrates normal size, shape, and echogenicity.',
                        'Hepatic parenchyma shows homogeneous echotexture.',
                        'Portal and hepatic veins appear normal.',
                        'No focal lesions identified.',
                        'Liver span measures within normal limits (approximately 15-16 cm in mid-clavicular line).'
                    ],
                    mild: [
                        'Mild hepatomegaly with liver span measuring [X] cm.',
                        'Mild increase in hepatic echogenicity suggestive of fatty infiltration (Grade I).',
                        'Small simple hepatic cyst measuring [X] cm.',
                        'Mild portal vein dilatation.',
                        'Minimal perihepatic fluid collection.'
                    ],
                    moderate: [
                        'Moderate hepatomegaly with coarse echotexture.',
                        'Moderate fatty infiltration (Grade II) with increased echogenicity.',
                        'Multiple small hepatic cysts.',
                        'Moderate portal hypertension with splenomegaly.',
                        'Focal liver lesion measuring [X] cm, likely hemangioma.'
                    ],
                    severe: [
                        'Severe hepatomegaly with heterogeneous echotexture.',
                        'Cirrhotic liver with nodular surface and coarse echo pattern.',
                        'Large focal liver lesion measuring [X] cm with suspicious features.',
                        'Severe portal hypertension with ascites and splenomegaly.',
                        'Multiple metastatic lesions throughout the liver parenchyma.'
                    ]
                },
                'Gallbladder and Biliary Tree': {
                    normal: [
                        'Gallbladder appears normal in size, shape, and wall thickness.',
                        'Gallbladder wall measures less than 3mm.',
                        'No gallstones or sludge identified.',
                        'Common bile duct measures within normal limits (<6mm).',
                        'Intrahepatic biliary ducts are not dilated.'
                    ],
                    mild: [
                        'Small gallbladder polyp measuring [X] mm.',
                        'Gallbladder sludge without stones.',
                        'Minimal gallbladder wall thickening (3-4mm).',
                        'Mild common bile duct dilatation (6-8mm).',
                        'Single small gallstone without acoustic shadowing.'
                    ],
                    moderate: [
                        'Multiple gallstones with acoustic shadowing.',
                        'Moderate gallbladder wall thickening (4-6mm).',
                        'Moderate common bile duct dilatation (8-10mm).',
                        'Gallbladder polyp measuring [X] mm requiring follow-up.',
                        'Chronic cholecystitis with contracted gallbladder.'
                    ],
                    severe: [
                        'Acute cholecystitis with marked wall thickening (>6mm) and pericholecystic fluid.',
                        'Impacted gallstone in Hartmann\'s pouch with hydrops.',
                        'Severe common bile duct dilatation (>10mm) with intrahepatic duct dilatation.',
                        'Gallbladder empyema with echogenic content.',
                        'Suspected gallbladder carcinoma with wall irregularity.'
                    ]
                },
                'Pancreas': {
                    normal: [
                        'Pancreas appears normal in size and echogenicity in visualized portions.',
                        'Pancreatic duct measures within normal limits (<2mm).',
                        'No focal pancreatic lesions identified.',
                        'Peripancreatic fat appears normal.',
                        'Head, body, and tail of pancreas show homogeneous echotexture.'
                    ],
                    mild: [
                        'Mild pancreatic duct dilatation (2-3mm).',
                        'Small pancreatic cyst measuring [X] mm.',
                        'Mild increase in pancreatic echogenicity.',
                        'Minimal peripancreatic fluid.',
                        'Age-related pancreatic atrophy with fatty replacement.'
                    ],
                    moderate: [
                        'Moderate pancreatic duct dilatation (3-5mm).',
                        'Multiple small pancreatic cysts.',
                        'Moderate chronic pancreatitis changes with calcifications.',
                        'Focal pancreatic mass measuring [X] cm requiring further evaluation.',
                        'Moderate peripancreatic inflammatory changes.'
                    ],
                    severe: [
                        'Severe pancreatic duct dilatation (>5mm) with beading.',
                        'Large pancreatic mass measuring [X] cm with local invasion.',
                        'Acute pancreatitis with severe peripancreatic inflammation.',
                        'Pancreatic pseudocyst measuring [X] cm.',
                        'Chronic pancreatitis with severe atrophy and calcifications.'
                    ]
                },
                'Spleen': {
                    normal: [
                        'Spleen appears normal in size and echogenicity.',
                        'Splenic length measures approximately [X] cm (normal <12cm).',
                        'Homogeneous splenic parenchyma.',
                        'No focal splenic lesions identified.',
                        'Splenic vessels appear normal.'
                    ],
                    mild: [
                        'Mild splenomegaly with splenic length [X] cm.',
                        'Small splenic cyst measuring [X] mm.',
                        'Mild splenic congestion.',
                        'Accessory spleen noted.',
                        'Small calcified granuloma.'
                    ],
                    moderate: [
                        'Moderate splenomegaly measuring [X] cm.',
                        'Multiple small splenic lesions.',
                        'Moderate splenic congestion with portal hypertension.',
                        'Splenic infarct with wedge-shaped hypoechoic area.',
                        'Moderate splenic enlargement secondary to hematological disorder.'
                    ],
                    severe: [
                        'Massive splenomegaly measuring [X] cm.',
                        'Large splenic mass measuring [X] cm.',
                        'Severe splenic congestion with varices.',
                        'Multiple splenic infarcts.',
                        'Splenic rupture with hematoma and free fluid.'
                    ]
                },
                'Kidneys and Adrenals': {
                    normal: [
                        'Both kidneys appear normal in size, shape, and echogenicity.',
                        'Right kidney measures [X] cm, left kidney measures [X] cm.',
                        'Normal corticomedullary differentiation preserved.',
                        'No hydronephrosis or nephrolithiasis.',
                        'Renal vessels show normal flow pattern.'
                    ],
                    mild: [
                        'Small simple renal cyst measuring [X] mm.',
                        'Mild increase in renal echogenicity.',
                        'Small non-obstructing renal calculus.',
                        'Mild pyelocaliectasis without obstruction.',
                        'Mild renal cortical thinning.'
                    ],
                    moderate: [
                        'Multiple renal cysts (polycystic kidney disease).',
                        'Moderate hydronephrosis with pelvic dilatation.',
                        'Moderate renal echogenicity suggesting chronic kidney disease.',
                        'Renal calculus with mild hydronephrosis.',
                        'Moderate loss of corticomedullary differentiation.'
                    ],
                    severe: [
                        'Severe hydronephrosis with marked pelvic dilatation.',
                        'Large renal mass measuring [X] cm.',
                        'End-stage renal disease with small echogenic kidneys.',
                        'Large obstructing calculus with severe hydronephrosis.',
                        'Acute renal failure with increased echogenicity and loss of differentiation.'
                    ]
                },
                'Urinary Bladder': {
                    normal: [
                        'Urinary bladder appears normal in size and wall thickness.',
                        'Bladder wall measures less than 3mm when distended.',
                        'No intraluminal masses or debris.',
                        'No significant post-void residual.',
                        'Bladder outline is smooth and regular.'
                    ],
                    mild: [
                        'Mild bladder wall thickening (3-5mm).',
                        'Small amount of bladder debris.',
                        'Mild post-void residual (50-100ml).',
                        'Small bladder diverticulum.',
                        'Mild bladder trabeculation.'
                    ],
                    moderate: [
                        'Moderate bladder wall thickening (5-8mm).',
                        'Moderate post-void residual (100-200ml).',
                        'Bladder mass measuring [X] cm requiring cystoscopy.',
                        'Moderate bladder trabeculation with diverticula.',
                        'Chronic cystitis with wall thickening.'
                    ],
                    severe: [
                        'Severe bladder wall thickening (>8mm).',
                        'Large bladder mass with invasion.',
                        'Significant post-void residual (>200ml).',
                        'Bladder outlet obstruction with severe trabeculation.',
                        'Bladder rupture with extravasation.'
                    ]
                },
                'Aorta and IVC': {
                    normal: [
                        'Abdominal aorta appears normal in caliber and wall thickness.',
                        'Aortic diameter measures within normal limits (<3cm).',
                        'IVC appears normal with appropriate respiratory variation.',
                        'No evidence of aortic aneurysm or dissection.',
                        'Normal aortic and IVC flow patterns.'
                    ],
                    mild: [
                        'Mild aortic ectasia with diameter 3.0-3.5cm.',
                        'Minimal aortic wall calcification.',
                        'Mild IVC dilatation.',
                        'Small amount of retroperitoneal fluid.',
                        'Mild atherosclerotic changes.'
                    ],
                    moderate: [
                        'Moderate abdominal aortic aneurysm measuring 3.5-5.0cm.',
                        'Moderate IVC dilatation with reduced respiratory variation.',
                        'Moderate aortic wall calcification.',
                        'Moderate retroperitoneal lymphadenopathy.',
                        'IVC thrombosis (partial).'
                    ],
                    severe: [
                        'Large abdominal aortic aneurysm measuring >5.0cm.',
                        'Aortic dissection with intimal flap.',
                        'Severe IVC dilatation suggesting right heart failure.',
                        'Complete IVC thrombosis.',
                        'Ruptured aortic aneurysm with retroperitoneal hematoma.'
                    ]
                },
                'Bowel and Peritoneum': {
                    normal: [
                        'Bowel loops appear normal with appropriate peristalsis.',
                        'No bowel wall thickening or obstruction.',
                        'No free fluid in the peritoneal cavity.',
                        'No lymphadenopathy detected.',
                        'Normal appendix when visualized.'
                    ],
                    mild: [
                        'Mild bowel wall thickening in terminal ileum.',
                        'Small amount of free fluid in pelvis (physiologic).',
                        'Mild gaseous distension of bowel loops.',
                        'Small lymph nodes measuring <1cm.',
                        'Mild inflammatory changes in right iliac fossa.'
                    ],
                    moderate: [
                        'Moderate bowel wall thickening suggestive of inflammatory bowel disease.',
                        'Moderate ascites with septations.',
                        'Partial small bowel obstruction.',
                        'Moderate lymphadenopathy with nodes measuring 1-2cm.',
                        'Appendiceal wall thickening with periappendiceal fat stranding.'
                    ],
                    severe: [
                        'Severe bowel wall thickening with loss of wall stratification.',
                        'Massive ascites with loculated fluid.',
                        'Complete bowel obstruction with marked dilatation.',
                        'Large lymph node masses (>2cm).',
                        'Perforated appendicitis with abscess formation.'
                    ]
                },
                'Pelvis (if applicable)': {
                    normal: [
                        'Uterus appears normal in size and echogenicity (in females).',
                        'Ovaries appear normal bilaterally (in females).',
                        'Prostate appears normal in size and echogenicity (in males).',
                        'No pelvic free fluid.',
                        'No pelvic masses identified.'
                    ],
                    mild: [
                        'Small ovarian cyst measuring [X] mm.',
                        'Mild uterine enlargement.',
                        'Mild prostatic enlargement.',
                        'Small amount of fluid in pouch of Douglas.',
                        'Small fibroid measuring [X] mm.'
                    ],
                    moderate: [
                        'Moderate ovarian enlargement with multiple cysts.',
                        'Moderate uterine fibroids.',
                        'Moderate prostatic enlargement (BPH).',
                        'Moderate pelvic free fluid.',
                        'Complex adnexal mass requiring further evaluation.'
                    ],
                    severe: [
                        'Large ovarian mass measuring [X] cm.',
                        'Large uterine fibroids with degenerative changes.',
                        'Severe prostatic enlargement causing bladder outlet obstruction.',
                        'Large pelvic fluid collection/abscess.',
                        'Pelvic malignancy with local invasion.'
                    ]
                }
            },
            
            keywordMapping: {
                'abdominal pain': ['liver', 'gallbladder', 'pancreas', 'bowel', 'appendix'],
                'right upper quadrant pain': ['liver', 'gallbladder', 'biliary'],
                'epigastric pain': ['pancreas', 'stomach', 'duodenum'],
                'flank pain': ['kidney', 'ureter', 'stone'],
                'jaundice': ['liver', 'biliary', 'pancreas', 'bile duct'],
                'hematuria': ['kidney', 'bladder', 'stone', 'mass'],
                'ascites': ['liver', 'peritoneum', 'fluid', 'cirrhosis'],
                'mass': ['liver', 'pancreas', 'kidney', 'spleen', 'tumor'],
                'stone': ['gallbladder', 'kidney', 'calculus', 'cholelithiasis'],
                'infection': ['inflammation', 'abscess', 'cholecystitis', 'pyelonephritis']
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
    
    // Handle new structured findings format
    if (typeof commonFindings === 'object' && commonFindings.normal) {
        // Use the new structured format with severity levels
        const keywords = {
            'normal': ['normal', 'unremarkable', 'intact', 'preserved', 'no abnormality', 'appears normal', 'within normal'],
            'tear': ['tear', 'rupture', 'discontinuity', 'disruption'],
            'edema': ['edema', 'swelling', 'fluid', 'inflammation'],
            'degeneration': ['degeneration', 'wear', 'arthritis', 'degenerative'],
            'mass': ['mass', 'lesion', 'tumor', 'growth', 'nodule'],
            'fracture': ['fracture', 'break', 'crack', 'broken'],
            'effusion': ['effusion', 'fluid', 'collection'],
            'cyst': ['cyst', 'cystic'],
            'calculi': ['stone', 'calculi', 'calcification'],
            'thickening': ['thickening', 'thick', 'wall thickening'],
            'dilatation': ['dilatation', 'dilated', 'enlarged', 'distended'],
            'inflammation': ['inflammation', 'inflammatory', 'inflamed', 'infection'],
            'hepatomegaly': ['enlarged liver', 'liver enlargement', 'hepatomegaly'],
            'splenomegaly': ['enlarged spleen', 'spleen enlargement', 'splenomegaly'],
            'ascites': ['ascites', 'free fluid', 'fluid collection', 'abdominal fluid'],
            'hydronephrosis': ['hydronephrosis', 'kidney swelling', 'renal pelvis dilatation'],
            'fatty liver': ['fatty liver', 'steatosis', 'fatty infiltration'],
            'cirrhosis': ['cirrhosis', 'scarring', 'fibrosis', 'nodular liver']
        };

        // Determine severity based on findings
        let severity = 'normal';
        let foundPathology = false;
        
        // Check for severe conditions first
        const severeKeywords = ['severe', 'massive', 'large', 'extensive', 'complete', 'major', 'marked'];
        if (severeKeywords.some(keyword => findings.includes(keyword))) {
            severity = 'severe';
            foundPathology = true;
        }
        // Then moderate
        else if (['moderate', 'significant', 'notable'].some(keyword => findings.includes(keyword))) {
            severity = 'moderate';
            foundPathology = true;
        }
        // Then mild
        else if (['mild', 'minimal', 'small', 'trace', 'slight', 'early'].some(keyword => findings.includes(keyword))) {
            severity = 'mild';
            foundPathology = true;
        }
        // Check for specific pathology keywords
        else {
            for (const [pathType, pathKeywords] of Object.entries(keywords)) {
                if (pathType !== 'normal' && pathKeywords.some(keyword => findings.includes(keyword))) {
                    // Determine severity based on additional context
                    if (findings.includes('large') || findings.includes('severe') || findings.includes('extensive')) {
                        severity = 'severe';
                    } else if (findings.includes('moderate') || findings.includes('significant')) {
                        severity = 'moderate';
                    } else if (findings.includes('mild') || findings.includes('small') || findings.includes('minimal')) {
                        severity = 'mild';
                    } else {
                        severity = 'moderate'; // Default for pathology without severity modifier
                    }
                    foundPathology = true;
                    break;
                }
            }
        }
        
        // Get findings array for the determined severity
        const severityFindings = commonFindings[severity];
        if (severityFindings && severityFindings.length > 0) {
            // Try to find the most relevant finding
            if (foundPathology) {
                // Look for specific pathology matches
                for (const [pathType, pathKeywords] of Object.entries(keywords)) {
                    if (pathKeywords.some(keyword => findings.includes(keyword))) {
                        const relevantFindings = severityFindings.filter(finding => 
                            pathKeywords.some(keyword => finding.toLowerCase().includes(keyword))
                        );
                        if (relevantFindings.length > 0) {
                            content = relevantFindings[0];
                            break;
                        }
                    }
                }
                // If no specific match found, use first finding of the severity level
                if (!content) {
                    content = severityFindings[0];
                }
            } else {
                // Use normal findings
                content = commonFindings.normal[0];
            }
        } else {
            // Fallback to normal if severity level not found
            content = commonFindings.normal ? commonFindings.normal[0] : 'Section appears normal.';
        }
    } 
    // Handle legacy array format
    else if (Array.isArray(commonFindings)) {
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

        let foundPathology = false;
        
        for (const [pathType, pathKeywords] of Object.entries(keywords)) {
            if (pathKeywords.some(keyword => findings.includes(keyword))) {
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
        
        if (!foundPathology) {
            const normalFindings = commonFindings.filter(finding => 
                keywords.normal.some(keyword => finding.toLowerCase().includes(keyword))
            );
            content = normalFindings.length > 0 ? normalFindings[0] : commonFindings[0];
        }
    } else {
        content = 'Section appears normal.';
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
