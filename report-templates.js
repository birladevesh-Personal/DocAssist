// Sample Medical Reports for DocAssist Templates

const SAMPLE_REPORTS = {
    'mri-knee': {
        sample1: {
            title: "MRI KNEE - Normal Study",
            patientInfo: {
                name: "[Patient Name]",
                dob: "[Date of Birth]",
                mrn: "[Medical Record Number]",
                studyDate: "[Study Date]",
                referringPhysician: "[Referring Physician]"
            },
            clinicalHistory: "Knee pain and swelling following sports injury. Rule out internal derangement.",
            technique: "Multiplanar, multisequence MRI examination of the right knee was performed using our standard knee protocol. This included sagittal T1-weighted, sagittal proton density fat-saturated, coronal T1-weighted, coronal proton density fat-saturated, and axial proton density fat-saturated sequences.",
            findings: {
                "Bones and Bone Marrow": "The osseous structures demonstrate normal signal intensity and morphology. No acute fracture, bone marrow edema, or osteonecrosis is identified. The articular surfaces are smooth and intact.",
                "Menisci": "The medial and lateral menisci demonstrate normal triangular morphology and homogeneous low signal intensity on all pulse sequences. No meniscal tear or degeneration is identified.",
                "Cruciate Ligaments": "The anterior cruciate ligament (ACL) demonstrates normal morphology and signal intensity with intact fibers extending from the lateral femoral condyle to the anterior tibial spine. The posterior cruciate ligament (PCL) appears normal.",
                "Collateral Ligaments": "The medial collateral ligament (MCL) and lateral collateral ligament (LCL) demonstrate normal morphology and signal intensity. No sprain or tear is identified.",
                "Cartilage": "The articular cartilage of the patellofemoral and tibiofemoral compartments appears normal in thickness and signal intensity. No chondral defects or chondromalacia is identified.",
                "Joint Effusion": "No significant joint effusion is present.",
                "Soft Tissues": "The soft tissues about the knee appear unremarkable. The patellar and quadriceps tendons are intact."
            },
            impression: "Normal MRI examination of the right knee. No evidence of meniscal tear, ligamentous injury, or other internal derangement."
        },
        
        sample2: {
            title: "MRI KNEE - ACL Tear with Bone Contusion",
            patientInfo: {
                name: "[Patient Name]",
                dob: "[Date of Birth]",
                mrn: "[Medical Record Number]",
                studyDate: "[Study Date]",
                referringPhysician: "[Referring Physician]"
            },
            clinicalHistory: "Acute knee injury during soccer match with pivoting mechanism. Clinical suspicion of ACL tear.",
            technique: "Multiplanar, multisequence MRI examination of the left knee was performed using our standard knee protocol. This included sagittal T1-weighted, sagittal proton density fat-saturated, coronal T1-weighted, coronal proton density fat-saturated, and axial proton density fat-saturated sequences.",
            findings: {
                "Bones and Bone Marrow": "There is bone marrow edema involving the lateral femoral condyle and posterior aspect of the lateral tibial plateau, consistent with bone contusions. No acute fracture is identified.",
                "Menisci": "The medial meniscus demonstrates a posterior horn horizontal tear extending to the tibial surface. The lateral meniscus appears intact.",
                "Cruciate Ligaments": "Complete tear of the anterior cruciate ligament (ACL) at the mid-substance with discontinuous fibers and wavy contour. The posterior cruciate ligament (PCL) appears intact.",
                "Collateral Ligaments": "The medial and lateral collateral ligaments appear intact.",
                "Cartilage": "Mild chondromalacia of the lateral patellar facet. Otherwise, the articular cartilage appears preserved.",
                "Joint Effusion": "Moderate joint effusion is present.",
                "Soft Tissues": "Soft tissue swelling is noted about the knee. The patellar and quadriceps tendons appear intact."
            },
            impression: "1. Complete tear of the anterior cruciate ligament.\n2. Posterior horn medial meniscus tear.\n3. Bone contusions involving the lateral femoral condyle and lateral tibial plateau.\n4. Moderate joint effusion."
        },

        sample3: {
            title: "MRI KNEE - Degenerative Changes",
            patientInfo: {
                name: "[Patient Name]", 
                dob: "[Date of Birth]",
                mrn: "[Medical Record Number]",
                studyDate: "[Study Date]",
                referringPhysician: "[Referring Physician]"
            },
            clinicalHistory: "Chronic knee pain and stiffness. History of osteoarthritis.",
            technique: "Multiplanar, multisequence MRI examination of the right knee was performed using our standard knee protocol. This included sagittal T1-weighted, sagittal proton density fat-saturated, coronal T1-weighted, coronal proton density fat-saturated, and axial proton density fat-saturated sequences.",
            findings: {
                "Bones and Bone Marrow": "Moderate degenerative changes with osteophyte formation at the joint margins. Subchondral sclerosis and cystic changes are noted. No acute fracture or bone marrow edema.",
                "Menisci": "Degenerative tearing of the posterior horn of the medial meniscus with intrameniscal signal and surface irregularity. The lateral meniscus shows degenerative changes but no definite tear.",
                "Cruciate Ligaments": "The ACL and PCL demonstrate age-related changes but appear structurally intact.",
                "Collateral Ligaments": "The medial and lateral collateral ligaments appear intact.",
                "Cartilage": "Moderate to severe cartilage loss in the medial compartment with full-thickness cartilage defects. Mild cartilage thinning in the lateral compartment.",
                "Joint Effusion": "Small joint effusion is present.",
                "Soft Tissues": "Mild soft tissue swelling. The patellar and quadriceps tendons appear intact."
            },
            impression: "Moderate to severe degenerative changes of the knee with:\n1. Medial compartment cartilage loss\n2. Degenerative medial meniscus tear\n3. Osteophyte formation and subchondral changes\n4. Small joint effusion"
        }
    }
};

// Word Document Template Structure
const WORD_TEMPLATE_STRUCTURE = {
    'mri-knee': {
        sections: [
            {
                type: 'header',
                content: 'MAGNETIC RESONANCE IMAGING\nKNEE EXAMINATION',
                style: 'title'
            },
            {
                type: 'patient_info',
                fields: ['name', 'dob', 'mrn', 'studyDate', 'referringPhysician'],
                style: 'info_table'
            },
            {
                type: 'section',
                title: 'CLINICAL HISTORY',
                content: '[clinical_history]',
                style: 'body'
            },
            {
                type: 'section',
                title: 'TECHNIQUE',
                content: '[technique]',
                style: 'body'
            },
            {
                type: 'section',
                title: 'FINDINGS',
                subsections: [
                    'Bones and Bone Marrow',
                    'Menisci',
                    'Cruciate Ligaments',
                    'Collateral Ligaments',
                    'Cartilage', 
                    'Joint Effusion',
                    'Soft Tissues'
                ],
                style: 'body'
            },
            {
                type: 'section',
                title: 'IMPRESSION',
                content: '[impression]',
                style: 'impression'
            },
            {
                type: 'footer',
                content: 'Electronically signed by: [Radiologist Name]\nDate: [Report Date]',
                style: 'signature'
            }
        ]
    }
};

// Export for use in main application
window.SAMPLE_REPORTS = SAMPLE_REPORTS;
window.WORD_TEMPLATE_STRUCTURE = WORD_TEMPLATE_STRUCTURE;
