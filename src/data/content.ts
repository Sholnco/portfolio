export const profile = {
  name: "Matthew Olushola Oke",
  title: "Biomedical Scientist & Engineer | Biotechnology, AI & Software Engineering",
  subtitle: "Biomedical AI · Bioinformatics · Software Engineering",
  location: "Lagos, Nigeria",
  email: "matthewolushola@gmail.com",
  phone: "+234 813 055 8720",
  linkedin: "https://linkedin.com/in/olushola-matthew-b185481a",
  github: "https://github.com/Sholnco",
  orcid: "https://orcid.org/0000-0002-5307-0446",
  summary: "Biomedical Scientist and Engineer with an academic background in Medical Microbiology and Biomedical Engineering, complemented by professional training in Software Development, Data Science, Machine Learning and Bioinformatics. Currently pursuing a BSc in Computer Science, with a focus on Software Engineering and Artificial Intelligence.  A multidisciplinary professional working at the intersection of biomedical sciences, biotechnology, biomedical engineering and computational technology. Combines scientific knowledge and laboratory research experience with programming, data analytics, computational methods and emerging AI technologies to explore innovative solutions to biological, medical and healthcare challenges.  Professional competencies and developing expertise span:  - Biomedical Sciences and Laboratory Research: Microbiology, pharmaceutical microbiology, microbial investigation, laboratory analysis and experimental research. - Biotechnology and Biological Research: Biological systems, microbial biotechnology and applied biomedical research. - Biomedical Engineering: Medical technology, biomedical systems, instrumentation and engineering innovation. - Artificial Intelligence and Machine Learning: Intelligent systems, predictive modelling, computer vision and data-driven applications. - Software Engineering and Development: Python programming, application development, software architecture and biomedical software solutions. - Bioinformatics and Computational Biology: Biological data analysis, computational approaches and the integration of biological and computational research. - Data Science and Analytics: Data processing, statistical analysis, visualisation and research-driven insights.  Long-term professional objective: To integrate experimental biomedical science, biotechnology, computational research, artificial intelligence and engineering innovation to advance scientific discovery, develop intelligent biomedical technologies and deliver practical solutions to real-world biological, medical and healthcare challenges.",
  yearsLabExperience: "3+",
  cvUrl: "/cv.pdf",
};

export const careerPositioning = {
  primary: "Biomedical AI & Software Engineer",
  specialisations: [
    "Biomedical Software Engineering",
    "AI and Computer Vision",
    "Bioinformatics and Computational Biology",
    "Biomedical Engineering and Medical Devices",
    "Biomedical Research and Biotechnology",
  ],
  additional: "Digital Education and STEM Training",
};

export const expertiseAreas = [
  { number: "01", title: "Microbiology & Wet-Lab Research", desc: "Medical microbiology, bacteriology, parasitology, antimicrobial testing, and laboratory diagnostics." },
  { number: "02", title: "Biomedical Engineering", desc: "Biomedical instrumentation, device prototyping, and technology development." },
  { number: "03", title: "Data Science", desc: "Statistical analysis, data analytics, visualization, and scientific interpretation." },
  { number: "04", title: "Bioinformatics", desc: "Genomics, sequence analysis, and computational biology." },
  { number: "05", title: "AI & Machine Learning", desc: "Predictive modelling, computer vision, and intelligent biomedical applications." },
  { number: "06", title: "Software Engineering", desc: "Python architecture, APIs, databases, automated testing, and deployed systems." },
];

export const skills = [
  {
    category: "Laboratory & Biomedical Science",
    items: ["Medical Microbiology", "Pharmaceutical Microbiology", "Biotechnology", "Microbial Analysis", "Laboratory Diagnostics", "Antimicrobial Testing", "Specimen Handling", "Laboratory Safety"],
    level: "Advanced",
  },
  {
    category: "Programming & Software",
    items: ["Python", "SQL", "API Development", "Database Management", "Automated Testing", "Software Architecture", "Git/GitHub", "Vercel Deployment"],
    level: "Proficient",
  },
  {
    category: "AI & Data Science",
    items: ["Machine Learning", "Computer Vision", "OpenCV", "Predictive Analytics", "Statistical Data Analysis", "Pandas", "NumPy", "scikit-learn", "Data Visualization"],
    level: "Proficient",
  },
  {
    category: "Bioinformatics & Computational Biology",
    items: ["Bioinformatics", "Comparative Genomics", "Viral Genomics", "Sequence Analysis", "DNA/RNA Data Analysis"],
    level: "Proficient",
  },
  {
    category: "Biomedical Engineering & Modelling",
    items: ["Computational Biomedical Engineering", "Biomedical Mathematical Modelling", "Differential-Equation Modelling", "Numerical Methods (RK4)"],
    level: "Proficient",
  },
  {
    category: "Tools",
    items: ["Power BI", "Microsoft Excel", "Git/GitHub", "Linux"],
    level: "Advanced",
  },
];

export const projects = [
  {
    slug: "ayotayo-cbt-platform",
    stack: "Next.js, API routes, database-backed records, Vercel",
    outcome: "1000+ active users, 99.9% exam uptime, automated report cards and CBT grading",
    title: "Ayotayo Schools CBT & School Management Platform",
    shortDescription: "Live full-stack school portal for computer-based testing, automated WAEC/JAMB-aligned report cards, student promotion, and class management (1000+ active users).",
    tags: ["Web App", "Full-Stack", "API", "Database", "EdTech", "Vercel"],
    problem: "Ayotayo Schools needed a secure, reliable platform to run CBT exams for 1000+ students, automate report cards, and manage classes without manual grading bottlenecks.",
    approach: "Built a full-stack web platform with secure CBT delivery, real-time monitoring, auto-grading, instant results, automated report cards, role-based management, bulk promotion, and WAEC/JAMB-aligned grading. Deployed on Vercel with database-backed record storage.",
    result: "Live production system serving 1000+ active users with 99.9% exam uptime, replacing manual grading with automated, auditable workflows.",
    contribution: "Architected and deployed the platform end-to-end: frontend/UI, backend APIs, database operations, exam security, auto-grading logic, report card generation, and production deployment.",
    improvement: "Add offline exam mode for unstable networks, audit logs, SMS/email parent notifications, and AI question-bank analytics.",
    github: "https://github.com/Sholnco",
    link: "https://ayotayoschoolscbt.vercel.app/",
  },
  {
    slug: "bccas",
    stack: "Python, OpenCV, scikit-learn, image processing, desktop/mobile UI",
    outcome: "Automated microbial colony detection and counting; calibration & QC validated",
    title: "Biological Colony Chamber Analysis System (BCCAS v7)",
    shortDescription: "Desktop and mobile-compatible computer-vision system for automated microbial colony detection, counting, and laboratory workflow management (v7).",
    tags: ["Python", "OpenCV", "Machine Learning", "Computer Vision", "Desktop/Mobile"],
    problem: "Manual microbial colony counting is slow, subjective, and error-prone. Laboratories need a consistent, auditable, automated method for quantifying colonies from plate images.",
    approach: "Developed BCCAS v7 with a modular Python architecture: image pre-processing, adaptive thresholding, colony segmentation, circle/contour detection, ML-assisted refinement, plate calibration, QC checks, statistical reporting, and a desktop/mobile-compatible interface for lab workflows.",
    result: "Automated colony detection and quantification pipeline with plate calibration and QC; validated against manual counts on a laboratory plate dataset, supporting reproducible colony data and experiment records.",
    contribution: "Designed the system architecture, implemented the OpenCV/ML pipeline, built plate calibration and QC assessment logic, and integrated dataset validation and reporting.",
    improvement: "Expand validation to multi-laboratory datasets, add U-Net segmentation for overlapping colonies, and expose a cloud API for remote lab use.",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "t2dm-model",
    title: "T2DM Computational Biomedical Model",
    shortDescription: "Differential-equation model of glucose-insulin dynamics in Type 2 Diabetes Mellitus, solved numerically with RK4 and parameter sensitivity analysis.",
    tags: ["Python", "Numerical Methods", "Biomedical Modelling", "RK4"],
    problem: "Understanding glucose-insulin dynamics in Type 2 Diabetes requires modelling how physiological variables change over time.",
    approach: "Formulated a differential-equation model of glucose-insulin dynamics, implemented a Fourth-Order Runge-Kutta (RK4) solver in Python, and analysed parameter sensitivity and system behaviour.",
    result: "Computational model demonstrating integration of biomedical engineering, mathematical modelling, numerical methods, and physiological data analysis.",
    contribution: "Formulated the equations, implemented the RK4 numerical solver, and analysed parameter effects on glucose-insulin behaviour.",
    improvement: "Incorporate patient-specific insulin sensitivity and validate against clinical time-series data.",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "biomedical-incubator",
    title: "Biomedical Incubator Design Project",
    shortDescription: "Low-cost working biomedical incubator prototype with temperature stabilization, forced-air distribution, and independent environmental monitoring.",
    tags: ["Biomedical Engineering", "Electrical Work", "Hardware", "Instrumentation"],
    problem: "Standard laboratory incubators are expensive and often out of reach for low-resource laboratories.",
    approach: "Designed and built a working prototype with electrical and thermal engineering, forced-air heat distribution, thermal management, and independent environmental monitoring.",
    result: "Working incubator prototype demonstrating thermal uniformity, insulation performance, and environmental control for laboratory use.",
    contribution: "Handled electrical/thermal engineering, forced-air design, temperature stabilization circuit, and monitoring system.",
    improvement: "Use industrial PID controllers, digital logging, and IoT remote monitoring.",
    github: "",
    link: "",
  },
  {
    slug: "psychosis-device",
    title: "Offline-First Support Device for Psychosis Management",
    shortDescription: "ESP32-S3 device delivering medication reminders, symptom check-ins, and a deterministic rule-based assistant.",
    tags: ["ESP32-S3", "Embedded C", "Healthcare Tech", "Safety"],
    problem: "Patients managing psychosis need reliable support between visits without internet dependence.",
    approach: "Designed an offline-first ESP32-S3 device with reminders, symptom check-ins, and six deterministic rule-based intents to eliminate hallucination risk.",
    result: "Working offline-first support device prioritising reliability and patient safety.",
    contribution: "Hardware architecture, embedded C firmware, and deterministic intent logic.",
    improvement: "Add low-power e-ink display and custom enclosure.",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "medlocate-ng",
    title: "MedLocateNG - Healthcare Discovery Platform",
    shortDescription: "Web platform helping Nigerians find nearby hospitals, pharmacies, blood banks, and doctors with emergency contacts and directions.",
    tags: ["Software Engineering", "Web App", "Healthcare Tech", "UI/UX"],
    problem: "Finding a functioning hospital, blood bank, or pharmacy quickly in emergencies or remote areas is difficult due to lack of centralized accessible information.",
    approach: "Built a responsive web app categorizing facilities with location search, facility details, emergency contacts, and directions.",
    result: "Functional discovery platform reducing time spent searching for emergency medical care.",
    contribution: "UI/UX design, frontend architecture, search/filter logic, and location data integration.",
    improvement: "Google Maps GPS routing, verified facility badges, and real-time availability updates.",
    github: "https://github.com/Sholnco",
    link: "",
  },
];

export const experience = [
  {
    role: "Research Intern - Pharmaceutical Microbiology & Biotechnology",
    org: "University of Lagos College of Medicine",
    period: "Oct 2026 - Present",
    bullets: [
      "Conduct laboratory-based research in pharmaceutical microbiology and biotechnology, including microbiological investigations and experimental work.",
      "Support experimental documentation, data recording, and analysis; maintain records under established safety and quality procedures.",
    ],
  },
  {
    role: "IT Systems Manager (Part-time)",
    org: "Ayotayo Schools, Lagos",
    period: "Jan 2026 - Present",
    bullets: [
      "Designed and deployed the school's CBT and school management web platform (1000+ active users, WAEC/JAMB-aligned grading, auto-grading, report cards, class promotion).",
      "Managed backend database operations, user profiles, exam records, and data security protocols.",
      "Directed hardware provisioning and secure LAN networking for examination laptops, ensuring 99.9% uptime.",
    ],
  },
  {
    role: "Research Intern - Genomics & Bioinformatics",
    org: "Genomac Institute Inc. - Remote",
    period: "May 2025 - Aug 2025",
    bullets: [
      "Conducted comparative and viral genomics projects using computational tools and biological datasets; performed DNA/RNA sequence analysis.",
      "Strengthened scientific writing through project reports and manuscript preparation.",
    ],
  },
  {
    role: "Laboratory Assistant",
    org: "Francel Medical Laboratory, Lagos",
    period: "Jun 2022 - Apr 2025",
    bullets: [
      "Performed microbiology diagnostics - culture, specimen analysis, and antimicrobial testing - across bacteriology, parasitology, and TB testing.",
      "Maintained laboratory records and documentation to quality and safety standards.",
    ],
  },
  {
    role: "Corps Liaison Officer & Volunteer Field Monitor",
    org: "NYSC & WHO",
    period: "May 2021 - Apr 2022",
    bullets: [
      "Monitored WHO health initiatives and community outreach programmes, tracking progress against project goals.",
      "Coordinated corps members and facilitated communication between NYSC, community leaders, and project teams.",
    ],
  },

  {
    role: "Undergraduate Research Student - Antimicrobial Research",
    org: "Olabisi Onabanjo University",
    period: "Sep 2019 - Oct 2020",
    bullets: [
      "Conducted supervised research investigating the antimicrobial properties of plant extracts.",
      "Independently designed and executed follow-up experiments; analysed results using scientific methodology.",
    ],
  },
  {
    role: "Laboratory / Research Trainee",
    org: "68 Nigeria Army Reference Hospital",
    period: "Mar 2018 - Dec 2018",
    bullets: [
      "Assisted in bacteriology, parasitology, and tuberculosis diagnostics under a Senior Medical Laboratory Scientist.",
      "Supported specimen handling, routine laboratory testing, and data recording under biosafety standards.",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Microbiology (Medical)",
    school: "Olabisi Onabanjo University, Nigeria",
    period: "2015 - 2019 · COMPLETED",
    detail: "Focus: Medical Microbiology, Laboratory Diagnostics, Microbial Analysis, Research Methodology",
  },
  {
    degree: "PGD Biomedical Engineering",
    school: "University of Lagos, Nigeria",
    period: "Oct 2026 · CERTIFICATE PENDING",
    detail: "Focus: Computational Biomedical Engineering, Biomedical Data Science, Machine Learning, Bioinformatics, Software Development",
  },
  {
    degree: "B.Sc. Computer Science (Software Engineering & AI)",
    school: "University of the People",
    period: "2026 - 2028 · IN PROGRESS (Expected 2028)",
    detail: "Focus: Software Engineering, Artificial Intelligence, Algorithms, Data Structures",
  },
];

export const publication = {
  citation: "Ekpunobi, F. N., Okoye, S. C., Oghonyon, E. I., Chukwunwejim, C. R., Ochieng, M. A., Idowu, O. T., Usen-Obong, S., Olushola, M. O., & Agu, K. C. (2025). Computational evaluation of indole alkaloids from Rauwolfia vomitoria as potential anticancer agents: Molecular docking and ADME profiling. Journal of Advances in Medical and Pharmaceutical Sciences, 27(10), 62-81.",
  doi: "https://doi.org/10.9734/jamps/2025/v27i10823",
  contribution: "Co-authored (8th of 9 authors): molecular docking preparation, ligand curation, and ADME profiling analysis.",
};

export const researchInterests = [
  { title: "Medical & Biomedical Research", desc: "Laboratory-based investigation of biomedical and health-related problems." },
  { title: "Pharmaceutical Microbiology & Biotechnology", desc: "Microbiological research for pharmaceutical and biotechnology applications." },
  { title: "Clinical & Medical Laboratory Research", desc: "Diagnostic methods, biological data, and evidence-based biomedical research." },
  { title: "Computational Microbiology", desc: "Integration of microbiological experimentation with computational analysis." },
  { title: "Biomedical AI & Machine Learning", desc: "AI/ML methods applied to biomedical and laboratory problems." },
  { title: "Bioinformatics & Computational Biology", desc: "Computational analysis of biological data, genomics, and molecular information." },
  { title: "Biomedical Image Analysis & Computer Vision", desc: "Image-based analysis of microbial and biomedical specimens." },
  { title: "Laboratory Automation & Intelligent Systems", desc: "Computational and engineering approaches to improve laboratory workflows." },
  { title: "Biomedical Data Science", desc: "Statistical analysis, predictive modelling, and data-driven biomedical research." },
  { title: "Antimicrobial & Infectious Disease Research", desc: "Microbiological and computational approaches to infectious disease." },
  { title: "Biomedical Engineering & Modelling", desc: "Engineering, mathematical, and computational methods for biomedical systems." },
];

export const certifications = [
  "Software Development - NITDA / 3MTT (2025)",
  "Data Science & Machine Learning - Data Science Nigeria (2025)",
  "Research Internship, Bioinformatics - Genomac Institute (2025)",
  "Bioinformatics Training - Helix Biogen Institute & ASM (2024)",
  "ISGlobal Barcelona Summer & Spring Programs (2024)",
  "Viral Genomics Mini Project - Genomac Institute (2025)",
  "Comparative Genomics Workshop - Genomac Institute (2025)",
  "Research Writing in Bioinformatics - Genomac Institute (2025)",
  "Academic Writing Skills - American Society for Microbiology (2025)",
];

export const researchStatement = `
My research focuses on AI-driven computational biology and biomedical engineering - developing intelligent tools that translate biological and clinical data into reliable, accessible healthcare solutions. I began in wet-lab medical microbiology, where manual colony counting introduced subjective variation and wasted time. That friction drove me to pursue a PGD in Biomedical Engineering and build BCCAS, a computer-vision system that automates microbial colony detection and analysis.

Building BCCAS taught me that applying computer vision to biology requires understanding both biological constraints (agar glare, colony overlap) and clinical needs for reproducibility. My interests span Biomedical AI, computational microbiology, bioinformatics, and intelligent laboratory systems. Through my genomics internship at Genomac and my ongoing B.Sc. in Computer Science (Software Engineering & AI), I am building the software and data-science foundations required to execute rigorous computational research.

My long-term goal is to develop intelligent laboratory and clinical systems that automate workflows and extract actionable insights from complex biological datasets.
`;

export const equipment = [
  { name: "GeneXpert Molecular Diagnostic System", image: "/images/equipment/genexpert-system.jpg", function: "Automated real-time PCR for rapid detection of pathogens such as Mycobacterium tuberculosis and rifampicin resistance.", skills: "Cartridge loading, barcode tracking, automated PCR assays, result interpretation, and diagnostic QC." },
  { name: "Astell Benchtop Autoclave", image: "/images/equipment/astell-autoclave.jpg", function: "High-pressure steam sterilization of glassware, media, instruments, and biohazardous waste.", skills: "Operating pressurized steam cycles, monitoring gauges, sterile loading, and biosafety protocols." },
  { name: "Eppendorf Centrifuge 5702 R", image: "/images/equipment/eppendorf-centrifuge-5702r.jpg", function: "Refrigerated benchtop centrifugation for separating blood, serum, plasma, urine, and microbiological suspensions.", skills: "Balancing tubes, setting RPM/RCF and temperature, safe operation, and supernatant handling." },
  { name: "Biohazard Laboratory Refrigerator", image: "/images/equipment/biohazard-refrigerator.jpg", function: "Cold storage of clinical specimens, reagents, culture media, and biohazardous samples.", skills: "Cold-chain preservation, daily temperature logging, biohazard containment, and safe sample handling." },
  { name: "Thermo Scientific Microfuge 16", image: "/images/equipment/thermo-microfuge-16.jpg", function: "Rapid micro-centrifugation of small-volume samples for DNA/RNA extraction, cell pelleting, and phase separation.", skills: "Rotor balancing, programming RPM/RCF and pulse-spin cycles, and spin-column separation." },
  { name: "BIOBASE CO2 Incubator (Air Jacket)", image: "/images/equipment/biobase-co2-incubator.jpg", function: "Maintains temperature, CO2 (5.0%), and humidity for cell culture and CO2-dependent microbiological incubation.", skills: "CO2/temperature monitoring, aseptic loading, contamination control, and environmental QC." },
  { name: "BD BACTEC FX40 & BD Phoenix M50 Systems", image: "/images/equipment/bd-bactec-fx40-system.jpg", function: "Automated blood culture monitoring paired with automated microbial identification (ID) and antimicrobial susceptibility testing (AST).", skills: "Culture bottle loading, monitoring growth curves, interpreting susceptibility profiles, and QC." },
  { name: "BD Phoenix M50 Automated Microbiology System", image: "/images/equipment/bd-phoenix-m50.jpg", function: "Automated microbial ID and antimicrobial susceptibility testing for clinical isolates.", skills: "Touchscreen operation, ID/AST panel loading, incubation tracking, and report interpretation." },
  { name: "NuAire LabGard Biosafety Cabinet", image: "/images/equipment/nuaire-biosafety-cabinet.jpg", function: "HEPA-filtered sterile workspace for infectious samples, TB GeneXpert preparation, and aseptic work.", skills: "Aseptic technique, airflow awareness, biohazard containment, and contamination control." },
  { name: "Eppendorf Centrifuge 5702 R (Open Rotor View)", image: "/images/equipment/eppendorf-centrifuge-5702r-open.jpg", function: "Swing-bucket rotor centrifugation for larger-volume tubes with refrigerated control.", skills: "Rotor loading and balancing, temperature/speed setting, and tube inspection." },
  { name: "Laboratory Hotplate", image: "/images/equipment/laboratory-hotplate.jpg", function: "Controlled heating of reagents, media, and glassware with ON/HOT safety indicators.", skills: "Temperature regulation, safe handling of heated surfaces, and thermal safety." },
  { name: "Boekel Scientific CCC 1.4d Incubator", image: "/images/equipment/boekel-ccc-1-4d-incubator.jpg", function: "Controlled-temperature culture incubation with wire shelving for tubes and samples.", skills: "Temperature setting, organized tube placement, and culture maintenance." },
  { name: "BD BACTEC FX40 Interior (Incubation Drawer)", image: "/images/equipment/bd-bactec-fx40-interior.jpg", function: "Automated blood culture incubation drawer with optical sensor indicators.", skills: "Bottle loading, reading sensor status, and tracking active slots." },
  { name: "VWR Laboratory Oven", image: "/images/equipment/vwr-laboratory-oven.jpg", function: "Drying, sterilizing, and heating glassware and equipment via dual control dials.", skills: "Temperature/timer control, safe loading, and thermal monitoring." },
  { name: "Laboratory Microwave (Not for Food Items)", image: "/images/equipment/laboratory-microwave.jpg", function: "Rapid heating of microbiological media and buffers in a laboratory-only microwave.", skills: "Safe heating protocols, power/time selection, and contamination prevention." },
  { name: "Automatic Voltage Regulator (Samsung AVR-2000VA)", image: "/images/equipment/automatic-voltage-regulator.jpg", function: "Stabilizes voltage to protect sensitive laboratory instruments from surges.", skills: "Power monitoring, safe equipment connection, and electrical safety." },
  { name: "FA2004A Analytical Balance", image: "/images/equipment/analytical-balance-fa2004a.jpg", function: "High-precision weighing (0.0001 g) of reagents and biological samples with glass draft shield.", skills: "Calibration, tare/zeroing, precise weighing, and contamination-free handling." },
];

export const fullSummary = "Biomedical Scientist and Engineer with an academic background in Medical Microbiology and Biomedical Engineering, complemented by professional training in Software Development, Data Science, Machine Learning and Bioinformatics. Currently pursuing a BSc in Computer Science, with a focus on Software Engineering and Artificial Intelligence.\n\nA multidisciplinary professional working at the intersection of biomedical sciences, biotechnology, biomedical engineering and computational technology. Combines scientific knowledge and laboratory research experience with programming, data analytics, computational methods and emerging AI technologies to explore innovative solutions to biological, medical and healthcare challenges.\n\nProfessional competencies and developing expertise span:\n\n- Biomedical Sciences and Laboratory Research: Microbiology, pharmaceutical microbiology, microbial investigation, laboratory analysis and experimental research.\n- Biotechnology and Biological Research: Biological systems, microbial biotechnology and applied biomedical research.\n- Biomedical Engineering: Medical technology, biomedical systems, instrumentation and engineering innovation.\n- Artificial Intelligence and Machine Learning: Intelligent systems, predictive modelling, computer vision and data-driven applications.\n- Software Engineering and Development: Python programming, application development, software architecture and biomedical software solutions.\n- Bioinformatics and Computational Biology: Biological data analysis, computational approaches and the integration of biological and computational research.\n- Data Science and Analytics: Data processing, statistical analysis, visualisation and research-driven insights.\n\nLong-term professional objective: To integrate experimental biomedical science, biotechnology, computational research, artificial intelligence and engineering innovation to advance scientific discovery, develop intelligent biomedical technologies and deliver practical solutions to real-world biological, medical and healthcare challenges.";
