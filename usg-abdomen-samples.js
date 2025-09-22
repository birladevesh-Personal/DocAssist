// USG Abdomen Sample Reports - Comprehensive Medical Templates
const USG_ABDOMEN_SAMPLE_REPORTS = {
    normalStudy: {
        title: "Normal USG Abdomen Study",
        patientInfo: {
            name: "John Smith",
            age: "45 years",
            gender: "Male",
            clinicalHistory: "Routine health checkup, abdominal screening"
        },
        clinicalFindings: "No abdominal complaints. Routine screening examination. Patient fasting for 8 hours.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: Routine health checkup, abdominal screening",
            findings: {
                "Liver": "The liver demonstrates normal size, shape, and echogenicity. Hepatic parenchyma shows homogeneous echotexture. Portal and hepatic veins appear normal. No focal lesions identified. Liver span measures within normal limits (approximately 15-16 cm in mid-clavicular line).",
                "Gallbladder and Biliary Tree": "Gallbladder appears normal in size, shape, and wall thickness. Gallbladder wall measures less than 3mm. No gallstones or sludge identified. Common bile duct measures within normal limits (<6mm). Intrahepatic biliary ducts are not dilated.",
                "Pancreas": "Pancreas appears normal in size and echogenicity in visualized portions. Pancreatic duct measures within normal limits (<2mm). No focal pancreatic lesions identified. Peripancreatic fat appears normal. Head, body, and tail of pancreas show homogeneous echotexture.",
                "Spleen": "Spleen appears normal in size and echogenicity. Splenic length measures approximately 10.5 cm (normal <12cm). Homogeneous splenic parenchyma. No focal splenic lesions identified. Splenic vessels appear normal.",
                "Kidneys and Adrenals": "Both kidneys appear normal in size, shape, and echogenicity. Right kidney measures 10.8 cm, left kidney measures 11.2 cm. Normal corticomedullary differentiation preserved. No hydronephrosis or nephrolithiasis. Renal vessels show normal flow pattern.",
                "Urinary Bladder": "Urinary bladder appears normal in size and wall thickness. Bladder wall measures less than 3mm when distended. No intraluminal masses or debris. No significant post-void residual. Bladder outline is smooth and regular.",
                "Aorta and IVC": "Abdominal aorta appears normal in caliber and wall thickness. Aortic diameter measures within normal limits (<3cm). IVC appears normal with appropriate respiratory variation. No evidence of aortic aneurysm or dissection. Normal aortic and IVC flow patterns.",
                "Bowel and Peritoneum": "Bowel loops appear normal with appropriate peristalsis. No bowel wall thickening or obstruction. No free fluid in the peritoneal cavity. No lymphadenopathy detected. Normal appendix when visualized.",
                "Pelvis (if applicable)": "Prostate appears normal in size and echogenicity. No pelvic free fluid. No pelvic masses identified."
            },
            impression: "Normal abdominal ultrasound examination. No focal abnormality detected.",
            recommendations: "Continue routine health maintenance. No immediate follow-up required."
        }
    },

    gallstones: {
        title: "Cholelithiasis - Multiple Gallstones",
        patientInfo: {
            name: "Sarah Johnson",
            age: "52 years",
            gender: "Female",
            clinicalHistory: "Right upper quadrant pain, especially after fatty meals. Nausea and bloating."
        },
        clinicalFindings: "Patient presents with right upper quadrant pain, worse after fatty meals. Associated nausea and bloating. Pain radiates to right shoulder. Murphy's sign negative.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: Right upper quadrant pain, especially after fatty meals. Nausea and bloating.",
            findings: {
                "Liver": "The liver demonstrates normal size, shape, and echogenicity. Hepatic parenchyma shows homogeneous echotexture. Portal and hepatic veins appear normal. No focal lesions identified. Liver span measures within normal limits (approximately 15 cm in mid-clavicular line).",
                "Gallbladder and Biliary Tree": "Multiple gallstones with acoustic shadowing identified within the gallbladder lumen. The largest stone measures approximately 1.2 cm in diameter. Gallbladder wall thickness appears normal (2.5mm). No pericholecystic fluid. Common bile duct measures within normal limits (4mm). Intrahepatic biliary ducts are not dilated. No evidence of acute cholecystitis.",
                "Pancreas": "Pancreas appears normal in size and echogenicity in visualized portions. Pancreatic duct measures within normal limits (<2mm). No focal pancreatic lesions identified.",
                "Spleen": "Spleen appears normal in size and echogenicity. Splenic length measures approximately 11 cm.",
                "Kidneys and Adrenals": "Both kidneys appear normal in size, shape, and echogenicity. Right kidney measures 10.5 cm, left kidney measures 11 cm. Normal corticomedullary differentiation preserved. No hydronephrosis or nephrolithiasis.",
                "Urinary Bladder": "Urinary bladder appears normal in size and wall thickness. No intraluminal masses or debris.",
                "Aorta and IVC": "Abdominal aorta appears normal in caliber and wall thickness. IVC appears normal with appropriate respiratory variation.",
                "Bowel and Peritoneum": "Bowel loops appear normal with appropriate peristalsis. No free fluid in the peritoneal cavity.",
                "Pelvis (if applicable)": "Uterus appears normal in size and echogenicity. Ovaries appear normal bilaterally. No pelvic free fluid."
            },
            impression: "Multiple gallstones (cholelithiasis) without evidence of acute cholecystitis. Largest stone measures 1.2 cm.",
            recommendations: "Clinical correlation recommended. Consider surgical consultation if symptoms persist or worsen. Dietary modification advised. Follow-up ultrasound in 6-12 months if asymptomatic."
        }
    },

    fattyLiver: {
        title: "Hepatic Steatosis (Fatty Liver)",
        patientInfo: {
            name: "Robert Chen",
            age: "48 years",
            gender: "Male",
            clinicalHistory: "Elevated liver enzymes on routine blood work. History of diabetes and obesity."
        },
        clinicalFindings: "Patient with elevated liver enzymes (ALT 85, AST 92). History of type 2 diabetes mellitus and obesity (BMI 32). No abdominal pain. Occasional fatigue.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: Elevated liver enzymes on routine blood work. History of diabetes and obesity.",
            findings: {
                "Liver": "Moderate hepatomegaly with liver span measuring 18.5 cm in mid-clavicular line. Moderate increase in hepatic echogenicity consistent with fatty infiltration (Grade II steatosis). Hepatic parenchyma shows increased echogenicity compared to renal cortex. Portal vein walls appear more prominent due to increased background echogenicity. No focal lesions identified.",
                "Gallbladder and Biliary Tree": "Gallbladder appears normal in size, shape, and wall thickness. No gallstones or sludge identified. Common bile duct measures within normal limits (5mm).",
                "Pancreas": "Pancreas appears normal in size and echogenicity in visualized portions. Mild increase in pancreatic echogenicity may be related to fatty infiltration.",
                "Spleen": "Spleen appears normal in size and echogenicity. Splenic length measures approximately 11.5 cm.",
                "Kidneys and Adrenals": "Both kidneys appear normal in size, shape, and echogenicity. Right kidney measures 11 cm, left kidney measures 11.3 cm. Normal corticomedullary differentiation preserved.",
                "Urinary Bladder": "Urinary bladder appears normal in size and wall thickness.",
                "Aorta and IVC": "Abdominal aorta appears normal in caliber. Mild atherosclerotic calcifications noted. IVC appears normal.",
                "Bowel and Peritoneum": "Bowel loops appear normal. No free fluid in the peritoneal cavity.",
                "Pelvis (if applicable)": "Prostate appears mildly enlarged consistent with age. No other pelvic abnormalities."
            },
            impression: "Moderate hepatomegaly with Grade II hepatic steatosis (fatty liver). Findings consistent with non-alcoholic fatty liver disease (NAFLD).",
            recommendations: "Clinical correlation with liver function tests. Lifestyle modification including weight reduction and dietary changes. Consider hepatologist consultation. Follow-up ultrasound in 6 months to assess response to treatment. Screen for diabetes complications."
        }
    },

    renalStones: {
        title: "Bilateral Renal Calculi",
        patientInfo: {
            name: "Maria Rodriguez",
            age: "38 years",
            gender: "Female",
            clinicalHistory: "Left flank pain radiating to groin. Hematuria. Previous history of kidney stones."
        },
        clinicalFindings: "Severe left flank pain with radiation to left groin and labia. Gross hematuria noted. Nausea and vomiting. Previous episode of kidney stones 2 years ago. Pain score 8/10.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: Left flank pain radiating to groin. Hematuria. Previous history of kidney stones.",
            findings: {
                "Liver": "The liver demonstrates normal size, shape, and echogenicity. No focal lesions identified.",
                "Gallbladder and Biliary Tree": "Gallbladder appears normal. No gallstones identified. Common bile duct measures within normal limits.",
                "Pancreas": "Pancreas appears normal in visualized portions.",
                "Spleen": "Spleen appears normal in size and echogenicity.",
                "Kidneys and Adrenals": "Right kidney measures 11.2 cm with normal echogenicity and corticomedullary differentiation. Multiple small echogenic foci with acoustic shadowing consistent with renal calculi noted in the right kidney, largest measuring 4mm in lower pole calyx. Left kidney measures 11.8 cm with mild pelvicaliectasis. Large echogenic focus with prominent acoustic shadowing consistent with renal calculus measuring approximately 8mm noted in the left renal pelvis. Mild hydronephrosis of left kidney with pelvic dilatation. No perinephric fluid collections.",
                "Urinary Bladder": "Urinary bladder appears normal in size and wall thickness. No intraluminal stones or masses identified.",
                "Aorta and IVC": "Abdominal aorta and IVC appear normal.",
                "Bowel and Peritoneum": "Bowel loops appear normal. No free fluid in the peritoneal cavity.",
                "Pelvis (if applicable)": "Uterus and ovaries appear normal. No adnexal masses. No pelvic free fluid."
            },
            impression: "Bilateral renal calculi. Large 8mm stone in left renal pelvis with associated mild hydronephrosis. Multiple smaller stones in right kidney. Findings consistent with nephrolithiasis causing left-sided obstruction.",
            recommendations: "Urgent urology consultation recommended for left renal pelvic stone with hydronephrosis. Consider CT urography for detailed stone mapping. Pain management and hydration. Stone analysis when passed. Metabolic evaluation for recurrent stone disease. Follow-up imaging in 2-4 weeks."
        }
    },

    acutePancreatitis: {
        title: "Acute Pancreatitis",
        patientInfo: {
            name: "David Wilson",
            age: "55 years",
            gender: "Male",
            clinicalHistory: "Severe epigastric pain radiating to back. Nausea, vomiting. History of alcohol use. Elevated lipase and amylase."
        },
        clinicalFindings: "Severe epigastric pain (9/10) with radiation to back. Multiple episodes of vomiting. History of chronic alcohol use. Elevated serum lipase (450 U/L) and amylase (380 U/L). Tenderness on palpation.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: Severe epigastric pain radiating to back. Nausea, vomiting. History of alcohol use. Elevated lipase and amylase.",
            findings: {
                "Liver": "The liver demonstrates normal size and echogenicity. No focal lesions identified. Portal vessels appear normal.",
                "Gallbladder and Biliary Tree": "Gallbladder appears normal without stones or wall thickening. Common bile duct measures 7mm (upper normal limits). Intrahepatic ducts are not dilated.",
                "Pancreas": "Pancreas appears enlarged and hypoechoic throughout. Pancreatic duct dilatation measuring 4mm. Loss of normal pancreatic lobular architecture. Peripancreatic fat shows increased echogenicity consistent with inflammatory changes. Moderate amount of peripancreatic fluid collection noted anterior to the pancreatic head and body. Pancreatic head measures 4.2cm (normal <3cm). Pancreatic tail is less well visualized due to overlying bowel gas.",
                "Spleen": "Spleen appears normal in size measuring 11cm. Normal echogenicity and homogeneous parenchyma.",
                "Kidneys and Adrenals": "Both kidneys appear normal in size, shape, and echogenicity. No hydronephrosis.",
                "Urinary Bladder": "Urinary bladder appears normal.",
                "Aorta and IVC": "Abdominal aorta and IVC appear normal in caliber.",
                "Bowel and Peritoneum": "Small amount of free fluid noted in the paracolic gutters bilaterally. Bowel loops show mild gaseous distension. No evidence of bowel obstruction.",
                "Pelvis (if applicable)": "Small amount of free fluid in pelvis, likely reactive."
            },
            impression: "Acute pancreatitis with pancreatic enlargement, duct dilatation, and peripancreatic inflammatory changes. Moderate peripancreatic fluid collection. Small amount of ascites.",
            recommendations: "Clinical correlation with laboratory findings (lipase/amylase). Conservative management with bowel rest, IV hydration, and pain control. Consider CT abdomen for better visualization of pancreatic necrosis and complications. Monitor for development of pseudocyst or other complications. Alcohol cessation counseling. Follow-up ultrasound in 1-2 weeks."
        }
    },

    liverCirrhosis: {
        title: "Liver Cirrhosis with Portal Hypertension",
        patientInfo: {
            name: "Margaret Thompson",
            age: "63 years",
            gender: "Female",
            clinicalHistory: "History of chronic hepatitis C. Ascites and peripheral edema. Suspected cirrhosis."
        },
        clinicalFindings: "Patient with known chronic hepatitis C infection. Progressive abdominal distension over 3 months. Bilateral lower extremity edema. Fatigue and weakness. Spider angiomata noted on examination.",
        generatedReport: {
            technique: "ABDOMINAL ULTRASOUND EXAMINATION\n\nTechnique: Real-time ultrasound examination of the abdomen was performed using a multifrequency curvilinear transducer (2-5 MHz) with standard imaging protocols. The examination was performed in the supine position with the patient fasting for at least 6-8 hours.\n\nCLINICAL HISTORY: History of chronic hepatitis C. Ascites and peripheral edema. Suspected cirrhosis.",
            findings: {
                "Liver": "The liver shows nodular surface contour and coarse, heterogeneous echotexture consistent with cirrhotic changes. Liver appears small measuring 13cm in mid-clavicular line. Right lobe shows atrophy while left lobe appears relatively enlarged. Multiple regenerative nodules noted throughout the parenchyma. Portal vein measures 14mm (dilated, normal <13mm). Hepatic veins show dampened waveforms on Doppler interrogation.",
                "Gallbladder and Biliary Tree": "Gallbladder wall shows mild thickening (4mm) likely secondary to ascites and hypoproteinemia. No gallstones identified. Common bile duct measures within normal limits.",
                "Pancreas": "Pancreas appears normal in visualized portions though visualization is limited due to ascites and overlying bowel gas.",
                "Spleen": "Massive splenomegaly with splenic length measuring 18.5cm (normal <12cm). Splenic parenchyma appears homogeneous. Findings consistent with portal hypertension.",
                "Kidneys and Adrenals": "Both kidneys appear normal in size and echogenicity. Right kidney 10.8cm, left kidney 11.2cm. Normal corticomedullary differentiation preserved.",
                "Urinary Bladder": "Urinary bladder appears normal though partially compressed by ascites.",
                "Aorta and IVC": "IVC appears dilated measuring 2.8cm with reduced respiratory variation, suggesting elevated right heart pressures. Abdominal aorta appears normal.",
                "Bowel and Peritoneum": "Large volume ascites present throughout the peritoneal cavity with floating bowel loops. Fluid appears anechoic consistent with transudate. No loculated collections or septations identified.",
                "Pelvis (if applicable)": "Large amount of free fluid in pelvis. Uterus and ovaries are difficult to visualize due to ascites but appear grossly normal."
            },
            impression: "Liver cirrhosis with nodular liver surface and coarse echotexture. Portal hypertension evidenced by splenomegaly, portal vein dilatation, and large volume ascites. Findings consistent with decompensated cirrhosis.",
            recommendations: "Hepatology consultation recommended. Consider paracentesis for diagnostic and therapeutic purposes. Evaluation for liver transplant candidacy. Monitor for hepatocellular carcinoma with serial imaging and alpha-fetoprotein levels. Doppler ultrasound of portal system may provide additional information. Avoid hepatotoxic medications. Follow-up imaging in 3-6 months."
        }
    }
};

// Export for use in main application
window.USG_ABDOMEN_SAMPLE_REPORTS = USG_ABDOMEN_SAMPLE_REPORTS;

// Function to get all sample reports
function getUSGAbdomenSamples() {
    return Object.keys(USG_ABDOMEN_SAMPLE_REPORTS).map(key => ({
        id: key,
        title: USG_ABDOMEN_SAMPLE_REPORTS[key].title,
        category: 'USG Abdomen'
    }));
}

// Function to load a specific sample report
function loadUSGAbdomenSample(sampleId) {
    return USG_ABDOMEN_SAMPLE_REPORTS[sampleId] || null;
}

// Function to get sample by clinical presentation
function getUSGSampleBySymptoms(symptoms) {
    const symptomMap = {
        'right upper quadrant pain': 'gallstones',
        'fatty meals': 'gallstones',
        'elevated liver enzymes': 'fattyLiver',
        'diabetes': 'fattyLiver',
        'obesity': 'fattyLiver',
        'flank pain': 'renalStones',
        'hematuria': 'renalStones',
        'kidney stone': 'renalStones',
        'epigastric pain': 'acutePancreatitis',
        'pancreatitis': 'acutePancreatitis',
        'alcohol': 'acutePancreatitis',
        'ascites': 'liverCirrhosis',
        'cirrhosis': 'liverCirrhosis',
        'hepatitis': 'liverCirrhosis'
    };
    
    const lowerSymptoms = symptoms.toLowerCase();
    for (const [symptom, sampleId] of Object.entries(symptomMap)) {
        if (lowerSymptoms.includes(symptom)) {
            return loadUSGAbdomenSample(sampleId);
        }
    }
    
    return loadUSGAbdomenSample('normalStudy'); // Default to normal study
}

// Export utility functions
window.getUSGAbdomenSamples = getUSGAbdomenSamples;
window.loadUSGAbdomenSample = loadUSGAbdomenSample;
window.getUSGSampleBySymptoms = getUSGSampleBySymptoms;
