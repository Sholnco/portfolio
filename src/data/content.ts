export const profile = {
  name: "Matthew Olushola Oke",
  title: "Biomedical Scientist & Engineer | Biotechnology, AI & Software Engineering",
  subtitle: "AI/ML • Bioinformatics • Software",
  location: "Lagos, Nigeria",
  email: "matthewolushola@gmail.com",
  phone: "+234 813 055 8720",
  linkedin: "https://linkedin.com/in/olushola-matthew-b185481a",
  github: "https://github.com/Sholnco",
  orcid: "https://orcid.org/0000-0002-5307-0446",
  summary:
    "Biomedical Scientist with an academic background in Medical Microbiology and Biomedical Engineering, complemented by professional training in Software Development, Data Science, Machine Learning and Bioinformatics. Currently pursuing a BSc in Computer Science, focusing on Software Engineering and Artificial Intelligence. Professional interests lie at the intersection of biomedical science, biotechnology research, biomedical engineering and computational technology - combining biological systems and laboratory investigations with programming, data analysis and computational methods. Developing expertise across Microbiology & Laboratory Research, Biomedical Engineering, Data Science & Analytics, Bioinformatics & Computational Biology, Artificial Intelligence & Machine Learning, and Software Engineering & Development. Long-term goal: integrate wet-lab science, computational research and engineering innovation to contribute to scientific discovery, biomedical technology development and practical solutions to real-world biological and healthcare challenges.",
  cvUrl: "/cv.pdf",
};

export const skills = [
  {
    category: "Laboratory & Biomedical Science",
    items: ["Medical Microbiology", "Pharmaceutical Microbiology", "Biotechnology", "Microbial Analysis", "Laboratory Diagnostics", "Antimicrobial Testing", "Specimen Handling", "Laboratory Safety"],
  },
  {
    category: "Programming & Software",
    items: ["Python", "SQL", "Software Development", "Scientific Programming", "Data Processing", "Image Processing"],
  },
  {
    category: "AI & Data Science",
    items: ["Machine Learning", "Computer Vision", "OpenCV", "Predictive Analytics", "Statistical Data Analysis", "Pandas", "NumPy", "scikit-learn", "Data Visualization"],
  },
  {
    category: "Bioinformatics & Computational Biology",
    items: ["Bioinformatics", "Comparative Genomics", "Viral Genomics", "Sequence Analysis", "DNA/RNA Data Analysis"],
  },
  {
    category: "Biomedical Engineering & Modelling",
    items: ["Computational Biomedical Engineering", "Biomedical Mathematical Modelling", "Differential-Equation Modelling", "Numerical Methods (RK4)"],
  },
  {
    category: "Tools",
    items: ["Power BI", "Microsoft Excel", "Git/GitHub"],
  },
];

export const projects = [
  {
    slug: "ayotayo-cbt-platform",
    title: "Ayotayo Schools CBT & School Management Platform",
    shortDescription: "Live full-stack school portal for computer-based testing, automated WAEC/JAMB-aligned report cards, student promotion, and class management (1000+ active users).",
    tags: ["Web App", "Full-Stack", "EdTech", "CBT", "Vercel"],
    problem: "Ayotayo Schools needed a secure, reliable digital platform to run computer-based examinations for 1000+ students, automate report card generation, and manage classes, teachers, and academic terms without manual grading bottlenecks.",
    approach: "Designed and built a complete web platform with secure CBT exam delivery, real-time monitoring, auto-grading and instant results, automated report cards with grades/comments/stamps, student/teacher/class management, bulk promotion, and performance tracking aligned with WAEC and JAMB standards.",
    result: "A live production platform serving 1000+ active users with 99.9% exam uptime, replacing manual grading and report card processes with automated, reliable workflows.",
    contribution: "I architected, built, and deployed the platform end-to-end - from UI/UX and frontend to backend database operations, exam security, auto-grading logic, report card generation, and production deployment on Vercel.",
    improvement: "Next iterations would add offline exam mode for unstable networks, role-based audit logs, SMS/email result notifications to parents, and AI-assisted question bank analytics.",
    github: "https://github.com/Sholnco",
    link: "https://ayotayoschoolscbt.vercel.app/",
  },
  {
    slug: "bccas",
    title: "Biological Colony Chamber Analysis System (BCCAS)",
    shortDescription: "Computer-vision system that automatically detects, counts, and analyses microbial colonies from laboratory plate images.",
    tags: ["Python", "OpenCV", "Machine Learning", "Microbiology"],
    problem: "Manual microbial colony counting is slow, subjective, and error-prone. Laboratory workflows need a consistent, automated method for quantifying colonies from plate images.",
    approach: "Built an image-processing pipeline using OpenCV to detect colonies from plate photographs, integrated machine-learning refinement for count accuracy, and added plate calibration, quality-control checks, and statistical analysis.",
    result: "A working system that automates colony detection and quantification, connects microbiological lab workflows to biomedical software, and provides research-oriented data management.",
    contribution: "I designed the entire computer vision pipeline (OpenCV) and integrated the machine learning models for colony counting. I also developed the plate calibration and QC assessment logic.",
    improvement: "I would use a larger, more diverse dataset of plate images with varying lighting conditions, implementing adaptive thresholding and a deep-learning segmentation model (like U-Net).",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "t2dm-model",
    title: "T2DM Computational Biomedical Model",
    shortDescription: "Differential-equation model of glucose-insulin dynamics in Type 2 Diabetes Mellitus, solved numerically with RK4.",
    tags: ["Python", "Numerical Methods", "Biomedical Modelling", "RK4"],
    problem: "Understanding glucose-insulin dynamics in Type 2 Diabetes requires modelling how physiological variables change over time.",
    approach: "Developed a mathematical model representing glucose-insulin dynamics, applied differential-equation modelling, and implemented numerical solution methods including Fourth-Order Runge-Kutta (RK4).",
    result: "A computational model demonstrating the integration of biomedical engineering, mathematical modelling, numerical methods, and computational analysis of a real physiological system.",
    contribution: "I formulated the mathematical equations representing glucose-insulin dynamics, implemented the Fourth-Order Runge-Kutta (RK4) numerical solver in Python, and analyzed the resulting physiological parameter changes.",
    improvement: "I would incorporate patient-specific data (e.g., varying insulin sensitivity) to simulate individualized disease progression.",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "biomedical-incubator",
    title: "Biomedical Incubator Design Project",
    shortDescription: "Low-cost working biomedical incubator prototype featuring temperature stabilization, forced-air heat distribution, and independent environmental monitoring.",
    tags: ["Biomedical Engineering", "Electrical Work", "Hardware", "Lab Equipment"],
    problem: "Standard laboratory incubators are expensive and often out of reach for low-resource laboratories, creating a need for a reliable, low-cost alternative.",
    approach: "Designed and built a working prototype, handling the electrical and thermal engineering, forced-air heat distribution system, independent environmental monitoring, and safety-focused thermal management.",
    result: "A fully working biomedical incubator prototype demonstrating thermal uniformity, effective insulation, and independent environmental control.",
    contribution: "I handled the electrical and thermal engineering, designed the forced-air distribution, implemented the temperature stabilization circuit, and built the independent environmental monitoring system.",
    improvement: "I would swap the basic thermal sensors for industrial-grade PID controllers and add a digital interface for real-time data logging.",
    github: "",
    link: "",
  },
  {
    slug: "psychosis-device",
    title: "Offline-First Support Device for Psychosis Management",
    shortDescription: "ESP32-S3 wearable/desktop device delivering medication reminders, symptom check-ins, and a rule-based assistant.",
    tags: ["ESP32-S3", "Embedded C", "Healthcare Tech"],
    problem: "Patients managing psychosis/schizophrenia need reliable support between clinical visits without dependence on internet connectivity.",
    approach: "Designed and built an offline-first ESP32-S3 device with medication reminders, symptom check-ins, and a rule-based conversational assistant with six deterministic intents.",
    result: "A working offline-first support device that prioritises reliability and safety for a vulnerable patient group.",
    contribution: "I designed the hardware architecture and wrote the embedded C code for the ESP32-S3, and developed the rule-based logic for the six deterministic intents.",
    improvement: "I would add a low-power e-ink display to improve battery life and design a custom 3D-printed enclosure.",
    github: "https://github.com/Sholnco",
    link: "",
  },
  {
    slug: "medlocate-ng",
    title: "MedLocateNG - Healthcare Discovery Platform",
    shortDescription: "A web platform to help Nigerians find nearby hospitals, pharmacies, blood banks, and doctors, providing directions and real-time facility information.",
    tags: ["Software Engineering", "Web App", "Healthcare Tech", "UI/UX"],
    problem: "In emergency situations or when living in remote areas, finding a functioning hospital, blood bank, or pharmacy quickly is difficult due to a lack of centralized, accessible information.",
    approach: "Built a responsive web application categorizing medical facilities with a clean, accessible interface for searching by location, viewing facility details, and accessing emergency contacts and directions.",
    result: "A fully functional discovery platform that bridges the gap between patients and healthcare providers, reducing the time spent searching for emergency medical care.",
    contribution: "I designed the UI/UX and developed the frontend architecture, built the search and filter logic, integrated the location data, and ensured responsiveness.",
    improvement: "I would integrate the Google Maps API for real-time GPS routing, add a verified badge system for facilities, and allow real-time availability updates.",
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
      "Designed and deployed the school's Computer-Based Testing (CBT) and school management web platform (1000+ active users, WAEC/JAMB-aligned grading, auto-grading exams, report cards, and class promotion).",
      "Spearheaded the deployment and administration of the CBT platform, ensuring 99.9% uptime during high-stakes examinations.",
      "Oversaw backend database operations, managing user profiles, exam records, and data security protocols.",
      "Directed hardware provisioning and network infrastructure, configuring examination laptops over a secure LAN.",
      "Supervised technical readiness and live exam support, troubleshooting system bottlenecks in real time.",
    ],
  },
  {
    role: "Research Intern - Genomics & Bioinformatics",
    org: "Genomac Institute Inc. - Remote",
    period: "May 2025 - Aug 2025",
    bullets: [
      "Conducted comparative and viral genomics projects using computational tools and biological datasets; performed DNA/RNA sequence analysis.",
      "Strengthened scientific writing and presentation through project reports and manuscript preparation.",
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
      "Coordinated corps members' activities and facilitated communication between NYSC, community leaders, and project teams.",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Microbiology (Medical)",
    school: "Olabisi Onabanjo University, Nigeria",
    period: "2015 - 2019",
    detail: "Focus: Medical Microbiology, Laboratory Diagnostics, Microbial Analysis, Research Methodology",
  },
  {
    degree: "PGD Biomedical Engineering",
    school: "University of Lagos, Nigeria",
    period: "Completed October 2026 (certificate pending)",
    detail: "Focus: Computational Biomedical Engineering, Biomedical Data Science, Machine Learning, Bioinformatics, Software Development, Biomedical Systems",
  },
  {
    degree: "B.Sc. Computer Science (Software Engineering & AI)",
    school: "University of the People",
    period: "Started 2026 (in progress)",
    detail: "",
  },
];

export const publication = {
  citation: "Ekpunobi, F. N., Okoye, S. C., Oghonyon, E. I., Chukwunwejim, C. R., Ochieng, M. A., Idowu, O. T., Usen-Obong, S., Olushola, M. O., & Agu, K. C. (2025). Computational evaluation of indole alkaloids from Rauwolfia vomitoria as potential anticancer agents: Molecular docking and ADME profiling. Journal of Advances in Medical and Pharmaceutical Sciences, 27(10), 62-81.",
  doi: "https://doi.org/10.9734/jamps/2025/v27i10823",
  contribution: "Co-authored (8th of 9 authors): performed molecular docking preparation, ligand curation, and ADME profiling analysis of indole alkaloids from Rauwolfia vomitoria.",
};

export const researchInterests = [
  { title: "Medical & Biomedical Research", desc: "Laboratory-based investigation of biomedical and health-related problems." },
  { title: "Pharmaceutical Microbiology & Biotechnology", desc: "Microbiological research relevant to pharmaceutical and biotechnology applications." },
  { title: "Clinical & Medical Laboratory Research", desc: "Laboratory investigation, diagnostic methods, biological data, and evidence-based biomedical research." },
  { title: "Computational Microbiology", desc: "Integration of microbiological experimentation with computational analysis and quantitative methods." },
  { title: "Biomedical AI & Machine Learning", desc: "Development and application of AI/ML methods to biomedical and laboratory problems." },
  { title: "Bioinformatics & Computational Biology", desc: "Computational analysis of biological data, genomics, and molecular information." },
  { title: "Biomedical Image Analysis & Computer Vision", desc: "Image-based analysis of microbial and biomedical specimens and laboratory data." },
  { title: "Laboratory Automation & Intelligent Systems", desc: "Development of computational and engineering approaches for improving laboratory workflows and analysis." },
  { title: "Biomedical Data Science", desc: "Statistical analysis, predictive modelling, and data-driven approaches to biomedical research." },
  { title: "Antimicrobial & Infectious Disease Research", desc: "Microbiological and computational approaches to antimicrobial activity, microbial analysis, and infectious disease research." },
  { title: "Biomedical Engineering & Modelling", desc: "Application of engineering, mathematical, and computational methods to biomedical systems and research." }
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
  "Academic Writing Skills - American Society for Microbiology (2025)"
];

export const researchStatement = `
I am driven by a single question: How can computational methods bridge the gap between raw laboratory data and clinical application? My background uniquely positions me to answer this. I began my career in wet-lab medical microbiology, where I experienced first-hand the inefficiencies of manual processes - specifically, the subjective and error-prone nature of counting microbial colonies.

This friction drove me to pursue a Postgraduate Diploma in Biomedical Engineering and led me to build the Biological Colony Chamber Analysis System (BCCAS). Building BCCAS taught me that applying computer vision to biological problems is not just about writing code; it requires understanding the biological constraints (like agar glare and colony overlapping) and the clinical need for reliable, reproducible data.

My research interests span Biomedical AI, computational microbiology, and bioinformatics. I am particularly interested in applying deep learning to diagnostic imaging and genomic data to facilitate early disease detection. Through my genomics internship at Genomac Institute and my ongoing B.Sc. in Computer Science, I am actively building the software engineering and data science foundations required to execute rigorous, reproducible computational research.

Ultimately, my goal in pursuing a Masters/PhD is to develop intelligent laboratory systems that not only automate workflows but also extract actionable insights from complex biological datasets, making diagnostics faster, cheaper, and more accessible.
`;

export const equipment = [
  {
    name: "GeneXpert Molecular Diagnostic System",
    image: "/images/equipment/genexpert-system.jpg",
    function: "Automated real-time PCR testing for rapid detection of pathogens such as Mycobacterium tuberculosis and rifampicin resistance.",
    skills: "Cartridge preparation and loading, barcode sample tracking, running automated PCR assays, interpreting molecular diagnostic results, and maintaining diagnostic quality control.",
  },
  {
    name: "Astell Benchtop Autoclave",
    image: "/images/equipment/astell-autoclave.jpg",
    function: "High-pressure steam sterilization of laboratory glassware, media, instruments, and biohazardous waste.",
    skills: "Operating pressurized steam cycles, monitoring temperature/pressure gauges, loading and unloading sterile materials, and adhering to biosafety sterilization protocols.",
  },
  {
    name: "Eppendorf Centrifuge 5702 R",
    image: "/images/equipment/eppendorf-centrifuge-5702r.jpg",
    function: "Refrigerated benchtop centrifugation used to separate blood, serum, plasma, urine, and microbiological suspensions by density at controlled temperatures.",
    skills: "Sample balancing and tube loading, setting RPM/RCF and refrigerated temperature, operating digital controls, and safe phase separation/supernatant handling.",
  },
  {
    name: "Biohazard Laboratory Refrigerator",
    image: "/images/equipment/biohazard-refrigerator.jpg",
    function: "Cold storage of clinical specimens, diagnostic reagents, culture media, and biohazardous laboratory samples at controlled temperatures.",
    skills: "Cold-chain sample preservation, daily temperature logging and quality control, biohazard containment, and safe handling of infectious/pathological materials.",
  },
  {
    name: "Thermo Scientific Microfuge 16",
    image: "/images/equipment/thermo-microfuge-16.jpg",
    function: "Rapid benchtop micro-centrifugation of small-volume samples (1.5/2.0 mL tubes) for DNA/RNA extraction, cell pelleting, and phase separation.",
    skills: "Loading and balancing microcentrifuge rotors, programming RPM/RCF and pulse-spin cycles, safe lid-latching, and spin-column/supernatant separation.",
  },
  {
    name: "BIOBASE CO2 Incubator (Air Jacket)",
    image: "/images/equipment/biobase-co2-incubator.jpg",
    function: "Maintains precise temperature, CO2 concentration (5.0%), and humidity for cell/tissue culture and CO2-dependent microbiological incubation.",
    skills: "CO2 and temperature parameter setting/monitoring, aseptic loading/unloading, contamination control under biohazard conditions, and environmental QC monitoring.",
  },
  {
    name: "BD BACTEC FX40 & BD Phoenix M50 Systems",
    image: "/images/equipment/bd-bactec-fx40-system.jpg",
    function: "Automated blood culture incubation and continuous monitoring for bloodstream infections, paired with automated microbial identification (ID) and antimicrobial susceptibility testing (AST).",
    skills: "Blood culture bottle loading and protocol setup, monitoring growth curves/positive alerts, interpreting susceptibility profiles, and diagnostic QC.",
  },
  {
    name: "BD Phoenix M50 Automated Microbiology System",
    image: "/images/equipment/bd-phoenix-m50.jpg",
    function: "Automated microbial identification (ID) and antimicrobial susceptibility testing (AST) for clinical bacterial isolates.",
    skills: "Operating the touchscreen interface, loading ID/AST panels, tracking incubation status, and interpreting automated susceptibility reports.",
  },
  {
    name: "NuAire LabGard Biosafety Cabinet",
    image: "/images/equipment/nuaire-biosafety-cabinet.jpg",
    function: "Provides a sterile, HEPA-filtered workspace for safe handling of infectious samples, TB GeneXpert sample preparation, and aseptic microbiological work.",
    skills: "Aseptic technique, airflow awareness, biohazard containment, clean/dirty area separation, and contamination control.",
  },
  {
    name: "Eppendorf Centrifuge 5702 R (Open Rotor View)",
    image: "/images/equipment/eppendorf-centrifuge-5702r-open.jpg",
    function: "Swing-bucket rotor centrifugation for larger-volume tubes, with clear view of sample loading and refrigerated parameters.",
    skills: "Swing-bucket rotor loading and balancing, setting refrigerated temperature and speed/time, and inspecting tube integrity after centrifugation.",
  },
  {
    name: "Laboratory Hotplate",
    image: "/images/equipment/laboratory-hotplate.jpg",
    function: "Controlled heating of laboratory reagents, media, or glassware using a rotary temperature dial with ON and HOT safety indicators.",
    skills: "Temperature regulation, safe handling of heated surfaces, monitoring thermal indicators, and maintaining laboratory heating safety.",
  },
  {
    name: "Boekel Scientific CCC 1.4d Complete Culture Control Incubator",
    image: "/images/equipment/boekel-ccc-1-4d-incubator.jpg",
    function: "Controlled-temperature culture incubation with wire shelving for culture tubes and microbiological samples.",
    skills: "Incubator temperature setting and monitoring, organized tube placement, and culture growth maintenance.",
  },
  {
    name: "BD BACTEC FX40 Interior (Incubation Drawer)",
    image: "/images/equipment/bd-bactec-fx40-interior.jpg",
    function: "Automated blood culture incubation drawer with green optical sensor indicators for monitoring loaded blood culture bottles in real time.",
    skills: "Loading and positioning blood culture bottles, reading optical sensor status lights, and tracking active culture slots.",
  },
  {
    name: "VWR Laboratory Oven",
    image: "/images/equipment/vwr-laboratory-oven.jpg",
    function: "Drying, sterilizing, and temperature-controlled heating of laboratory glassware and equipment via dual bottom control dials and front door latch.",
    skills: "Oven temperature and timer control, safe loading of glassware, and thermal safety monitoring.",
  },
  {
    name: "Laboratory Microwave (Not for Food Items)",
    image: "/images/equipment/laboratory-microwave.jpg",
    function: "Rapid heating of microbiological media, buffers, or reagents in a designated laboratory-only microwave.",
    skills: "Safe microwave heating protocols, power/time selection, and cross-contamination prevention.",
  },
  {
    name: "Automatic Voltage Regulator (Samsung AVR-2000VA)",
    image: "/images/equipment/automatic-voltage-regulator.jpg",
    function: "Stabilizes electrical voltage to protect sensitive laboratory instruments from power surges and fluctuations.",
    skills: "Power stabilization monitoring, safe connection of critical lab equipment, and electrical safety awareness.",
  },
  {
    name: "FA2004A Analytical Balance",
    image: "/images/equipment/analytical-balance-fa2004a.jpg",
    function: "High-precision weighing (0.0001 g) of chemical reagents, media components, and biological samples using a glass draft shield.",
    skills: "Calibration, tare/zeroing, precise weighing, draft-shield operation, and contamination-free sample handling.",
  },
];