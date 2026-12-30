const projects = [
  {
    id: 'financial-dashboard',
    title: 'Financial Analysis & Reporting Dashboard',
    type: 'Professional project', year: '2025–2026',
    cover: 'data', coverLabel: 'FINANCIAL INTELLIGENCE',
    groups: ['professional', 'ai-data'],
    summary: 'Made complex expenditure data easier to understand through interactive reporting and clear budget comparisons.',
    tags: ['Power BI', 'Excel', 'Data visualization'],
    description: 'A practical reporting solution developed during my Ontario Public Service co-op to help stakeholders review actual versus forecast spending across operational areas.',
    challenge: 'Operational costs were spread across reporting sources, making budget differences harder to review at a glance.',
    contribution: 'Created interactive Power BI dashboards and Excel-based tracking structures, organized source data, and used variance calculations and conditional indicators to surface areas requiring attention.',
    outcome: 'Made cost differences and trends easier to spot, improving budget-monitoring visibility and supporting more informed management discussions.',
    note: 'Professional project. Data and visual representation are illustrative; no government information is reproduced.'
  },
  {
    id: 'change-calendar',
    title: 'Automated Change & Incident Calendar',
    type: 'Professional project', year: '2025–2026',
    cover: 'calendar', coverLabel: 'WORKFLOW AUTOMATION',
    groups: ['professional', 'ai-data'],
    summary: 'Connected operational tracking tools into one calendar, reducing manual updates and improving visibility into upcoming changes.',
    tags: ['Power Automate', 'SharePoint', 'Power BI'],
    description: 'A centralized calendar and reporting workflow created during my government IT co-op to make change requests and incident scheduling easier for technical teams.',
    challenge: 'Change and incident details required repetitive manual tracking across systems and teams.',
    contribution: 'Developed an automated solution using Power Automate, Excel, SharePoint, and Power BI to organize scheduling information and operational updates.',
    outcome: 'Reduced repetitive tracking and gave stakeholders a clearer view of scheduled activities and incidents.',
    note: 'Professional project. This site does not contain internal systems, records, screenshots, or operational schedules.'
  },
  {
    id: 'emergency-ai',
    resources: [
      {label: 'View original Capstone I presentation', href: 'documents/911-capstone-project-presentation.pdf', type: 'Team presentation · 14 pages'},
      {label: 'Read requirements report', href: 'documents/911-capstone-customer-needs-report.pdf', type: 'Project report'}
    ],
    title: 'AI-Powered 911 & Intelligent Building Simulator',
    type: 'Academic · In development', year: '2026–2027',
    cover: 'ai', coverLabel: 'CAPSTONE / CONVERSATIONAL AI',
    groups: ['ai-data', 'engineering'],
    summary: 'Designing a connected emergency-training prototype where an AI caller and simulated building share one evolving incident.',
    tags: ['Conversational AI', 'System design', 'Requirements'],
    description: 'My engineering capstone explores how an AI-driven 911 training conversation can connect with smart-building simulation data and different emergency-response interfaces.',
    challenge: 'Callers, responders, instructors, and building sensors each know different parts of a developing emergency; a useful simulation must preserve those differences.',
    contribution: 'Contributed to stakeholder-needs analysis, organized eight major requirements groups, developed a requirements traceability matrix, and worked on the conversational-AI and structured incident-information design.',
    outcome: 'Established a clearer foundation for an integrated training prototype, including role-specific information boundaries, requirements priorities, and future validation activities.',
    note: 'Collaborative Capstone I project with Aagman Batra. The 911 training workstation and building digital twin have been demonstrated separately; system integration and validation are planned for Capstone II. This is a research/training prototype, not an operational emergency-response system.'
  },
  {
    id: 'findit',
    resources: [{label: 'View team presentation', href: 'documents/findit-team-presentation.pdf', type: 'Project presentation'}],
    title: 'FindIT — Campus Lost & Found App',
    type: 'Academic · Team project', year: '2025',
    cover: 'product', coverLabel: 'MOBILE PRODUCT / UX',
    groups: ['engineering'],
    summary: 'A user-focused mobile prototype to help students report, search for, and track lost and found items.',
    tags: ['Mobile app', 'UI/UX', 'Testing'],
    description: 'FindIT brings the campus lost-and-found process into an organized mobile experience, with item reporting, searchable listings, and status updates.',
    challenge: 'Reporting and recovering misplaced items can be fragmented and time-consuming in a campus environment.',
    contribution: 'Developed the app authentication component and collaborated on workflows, testing, and usability with the student team; helped deliver a functional prototype within four weeks.',
    outcome: 'Produced a prototype that makes the process of reporting and locating items more structured and easier to navigate.',
    note: 'Collaborative student project with Aagman Batra and other team members. The site describes a prototype, not a production campus service.'
  },
  {
    id: 'snort',
    title: 'Network Intrusion Detection with Snort',
    type: 'Academic · Security lab', year: '2025',
    cover: 'security', coverLabel: 'SECURITY / THREAT MONITORING',
    groups: ['engineering'],
    summary: 'Configured network intrusion detection and tested custom rules to make suspicious activity easier to identify.',
    tags: ['Snort', 'Kali Linux', 'Grafana'],
    description: 'A practical intrusion-detection project using Snort on Ubuntu to monitor network traffic, write detection rules, and visualize security events.',
    challenge: 'Suspicious network activity is difficult to respond to when alerts and traffic behavior are not clearly surfaced.',
    contribution: 'Configured Snort, created custom rules including FTP login monitoring, inspected network packets, tested scenarios with Kali Linux, and worked with Snorby/Grafana for alert visibility.',
    outcome: 'Demonstrated how rule-based detection and monitoring dashboards can improve the visibility and investigation of potential network threats.',
    note: 'Academic cybersecurity project; demonstrations were conducted in a controlled environment.'
  },
  {
    id: 'iot-security',
    title: 'IoT Home Security System',
    type: 'Academic · Engineering', year: '2025',
    cover: 'iot', coverLabel: 'SENSORS / EMBEDDED SYSTEMS',
    groups: ['engineering'],
    summary: 'Combined a Raspberry Pi with sensors and alerts to explore real-time home monitoring and connected-system design.',
    tags: ['Raspberry Pi', 'IoT', 'Sensors'],
    description: 'A sensor-based home security prototype that monitors environmental changes and motion, turning raw sensor activity into alerts and useful information.',
    challenge: 'Home monitoring requires sensor events to be captured and communicated reliably in a simple, understandable way.',
    contribution: 'Developed a Raspberry Pi-based monitoring approach, integrated multiple sensors and real-time alerts, and documented system behavior with use-case, sequence, and deployment diagrams.',
    outcome: 'Demonstrated the flow from connected sensors to monitoring and alerts, while strengthening hands-on system-design experience.',
    note: 'Academic engineering prototype.'
  },
  {
    id: 'campus-network',
    title: 'University Campus Network Design',
    type: 'Academic · Network modeling', year: 'Course project',
    cover: 'network', coverLabel: 'NETWORK ARCHITECTURE',
    groups: ['engineering'],
    summary: 'Designed and simulated a campus network topology using Cisco Packet Tracer and foundational networking principles.',
    tags: ['Cisco Packet Tracer', 'IP networking', 'Simulation'],
    description: 'A campus network design and simulation exercise focused on how devices, networks, and campus areas connect in a coherent infrastructure model.',
    challenge: 'A multi-building or multi-area network needs a clear topology, addressing plan, and connectivity logic.',
    contribution: 'Designed the topology in Cisco Packet Tracer and applied IP addressing, routing and switching fundamentals, and connectivity testing in hands-on network-modeling labs.',
    outcome: 'Strengthened practical knowledge of campus-network architecture, communication paths, and basic network troubleshooting.',
    note: 'Academic networking and simulation project.'
  },
  {
    id: 'genai-risk',
    title: 'Generative AI Risk & Responsible Adoption',
    type: 'Academic · Research', year: '2024',
    cover: 'research', coverLabel: 'AI SECURITY / GOVERNANCE',
    groups: ['ai-data', 'engineering'],
    summary: 'Examined the security, privacy, bias, and reliability risks of generative AI and identified practical mitigation approaches.',
    tags: ['AI security', 'Risk assessment', 'Governance'],
    description: 'A research-focused project evaluating risks that arise when organizations adopt generative AI systems.',
    challenge: 'Generative AI can introduce vulnerabilities and trust concerns, including prompt injection, data exposure, bias, and misinformation.',
    contribution: 'Researched AI threat scenarios, reviewed governance and security approaches such as NIST AI risk guidance and OWASP resources, and examined practical mitigation options.',
    outcome: 'Developed a structured understanding of responsible AI controls, privacy considerations, and the need for careful human oversight.',
    note: 'Academic research work; not a formal external security audit.'
  },
  {
  "id": "leafscope",
    "resources": [{"label": "View original team presentation", "href": "documents/leafscope-research-presentation.pdf", "type": "Team research presentation · 21 slides"}],
    "caseStudy": "projects/leafscope.html",
  "title": "LeafScope — Plant Disease Detection",
  "type": "Academic · Collaborative research",
  "year": "2026",
  "cover": "leafscope",
  "coverLabel": "COMPUTER VISION / ML",
  "groups": [
    "ai-data",
    "engineering"
  ],
  "summary": "Compared 12 image classifiers across 27 crop-condition classes; the selected compact model achieved 94.02% held-out macro-F1 in a controlled study.",
  "tags": [
    "Python",
    "TensorFlow / Keras",
    "scikit-learn",
    "Gradio"
  ],
  "description": "A collaborative machine-learning study evaluating plant-disease classification accuracy, model efficiency, and reliability across multiple crops using a controlled PlantVillage image subset.",
  "challenge": "Image classifiers can look accurate on clean datasets while failing on unfamiliar crops, degraded images, or resource-constrained deployments.",
  "contribution": "Contributed to the team project comparing neural and classical machine-learning approaches, reviewing validation and test results, examining robustness and interpretation, and presenting a local Gradio inference prototype. The study covered 12 candidates and 27 classes.",
  "outcome": "A validation-selected MobileNetV2 checkpoint reached 94.02% held-out macro-F1; the team also documented performance degradation under blur and noise. Results are limited to the controlled dataset, not field diagnosis.",
  "note": "Collaborative academic research with Aagman Batra and team members. Numerical findings are team experiment results, not individual or real-world deployment outcomes."
},
  {
  "id": "dvp-climate",
    "caseStudy": "projects/dvp-climate.html",
  "title": "Lower Don Valley Parkway Climate Resilience",
  "type": "Academic · Collaborative engineering",
  "year": "2026",
  "cover": "climate",
  "coverLabel": "GIS / RESILIENCE MODELING",
  "groups": [
    "engineering",
    "ai-data"
  ],
  "summary": "Evaluated flood exposure and alternative supply routes through geospatial screening, traffic analysis, inventory simulations, and cost comparisons.",
  "tags": [
    "Python",
    "GIS / HRDEM",
    "Scenario modeling",
    "Risk analysis"
  ],
  "description": "A team engineering study focused on the Lower Don Valley Parkway corridor and potential disruptions to essential deliveries in South Riverdale during a hypothetical prolonged flood closure.",
  "challenge": "Flooding can interrupt a critical road corridor, potentially disrupting food and fuel supply; potential adaptation measures need technical and economic evaluation.",
  "contribution": "Worked with the team on climate-adjusted flood-stage assumptions, terrain screening, traffic-based routing scenarios, 14-day supply modelling, and comparison of conceptual protection and reserve strategies.",
  "outcome": "The simulation examined seven supply scenarios. A proposed routing scenario reached 98.1% of a modeled normal food-delivery visit proxy under the study assumptions, helping the team compare options and surface uncertainties.",
  "note": "Collaborative Humber Polytechnic project involving Aagman Batra and other group members. Results are scenario estimates, not implemented public infrastructure or verified supply forecasts."
},
  {
  "id": "road-deicing",
    "resources": [{"label": "View original team presentation", "href": "documents/road-deicing-presentation.pdf", "type": "Course presentation · 8 slides"}],
    "caseStudy": "projects/road-deicing.html",
  "title": "Road De-icing & Environmental Impacts",
  "type": "Academic · Collaborative research",
  "year": "2026",
  "cover": "winter",
  "coverLabel": "SUSTAINABLE SYSTEMS",
  "groups": [
    "engineering"
  ],
  "summary": "Researched how road salt supports winter travel safety while affecting water, soil, ecosystems, and longer-term infrastructure sustainability.",
  "tags": [
    "Research",
    "Systems thinking",
    "Sustainability"
  ],
  "description": "A collaborative literature-based assessment of sodium chloride road treatment, downstream environmental effects, and approaches to more responsible winter maintenance in Ontario.",
  "challenge": "Road salt improves safety on icy roads, but chloride runoff and groundwater accumulation create long-term environmental and infrastructure trade-offs.",
  "contribution": "Reviewed published Ontario case studies and evidence across Earth systems; synthesized safety-environment trade-offs and described a conceptual weather- and GPS-informed treatment decision-support approach.",
  "outcome": "Produced research-based recommendations for controlled salt application, brine timing, and better protection of sensitive water resources.",
  "note": "Collaborative academic literature review. The proposed decision-support system was conceptual; no physical road treatment or software deployment occurred."
},
  {
  "id": "idps-research",
  "title": "Intrusion Detection & Prevention — Research Review",
  "type": "Academic · Cybersecurity research",
  "year": "2025",
  "cover": "security",
  "coverLabel": "NETWORK DEFENSE / RESEARCH",
  "groups": [
    "engineering"
  ],
  "summary": "Compared signature-based and anomaly-based security monitoring approaches, including opportunities and limitations of machine learning.",
  "tags": [
    "IDS / IPS",
    "Network security",
    "Research"
  ],
  "description": "A literature-based examination of intrusion detection and prevention system architecture, scalability, traffic analysis and security risks.",
  "challenge": "Different detection approaches make trade-offs between false alerts, detection coverage, operational overhead and adaptability.",
  "contribution": "Compared common IDPS architectures and reviewed research into anomaly detection, machine learning, distributed traffic monitoring, and privacy concerns.",
  "outcome": "Strengthened the technical basis for choosing and evaluating network-security monitoring approaches.",
  "note": "Academic research and literature review; not a production network deployment."
},
  {
  "id": "ai-tictactoe",
  "title": "AI-Powered Tic-Tac-Toe",
  "type": "Academic · Programming",
  "year": "2024",
  "cover": "tictactoe",
  "coverLabel": "GAME AI / PYTHON",
  "groups": [
    "ai-data",
    "engineering"
  ],
  "summary": "Developed a Python game with computer-controlled opponents and multiple difficulty levels to explore algorithmic decision-making.",
  "tags": [
    "Python",
    "Game logic",
    "AI fundamentals"
  ],
  "description": "An academic programming project using simple game-state evaluation and different opponent behaviors to explore decision-making in a constrained environment.",
  "challenge": "Design opponent behavior that responds to legal moves and offers varied difficulty without making the game rules unpredictable.",
  "contribution": "Worked on Python game logic, the turn-taking workflow and AI opponent behaviors for different play settings.",
  "outcome": "Produced an interactive game demonstrating algorithmic problem-solving and basic artificial-intelligence principles.",
  "note": "Academic project; this is game AI, not a large language model."
},
  {
  "id": "maze-robot",
  "title": "4WD Robot Car — Maze Navigation",
  "type": "Academic · Embedded systems",
  "year": "Course project",
  "cover": "robot",
  "coverLabel": "ROBOTICS / EMBEDDED",
  "groups": [
    "engineering"
  ],
  "summary": "Integrated an Arduino-controlled 4WD vehicle, sensors, and control logic to investigate navigation through a maze.",
  "tags": [
    "Arduino",
    "C",
    "Sensors",
    "SolidWorks"
  ],
  "description": "A collaborative embedded-systems project combining physical assembly, sensor readings and program-controlled motion in a maze-navigation task.",
  "challenge": "A moving robot must react to limited sensor readings and maintain useful control under physical constraints.",
  "contribution": "Applied embedded programming, sensor integration and engineering design concepts during build and navigation exercises.",
  "outcome": "Gained practical experience linking hardware, software and mechanical design for autonomous navigation experiments.",
  "note": "Academic prototype and laboratory project; not a commercially deployed robot."
},
  {
  "id": "sensehat",
  "title": "Raspberry Pi & Sense HAT Sensor Visualization",
  "type": "Academic · IoT lab",
  "year": "Course project",
  "cover": "iot",
  "coverLabel": "IOT / SENSOR DATA",
  "groups": [
    "engineering",
    "ai-data"
  ],
  "summary": "Used Python and Raspberry Pi Sense HAT to read sensors and visualize data on the onboard LED matrix.",
  "tags": [
    "Raspberry Pi",
    "Python",
    "Sense HAT"
  ],
  "description": "An embedded-computing exercise capturing sensor inputs and representing their outputs through the Sense HAT display and remote access tools.",
  "challenge": "Raw sensor readings need to be interpreted and visualized in a readable way on a constrained device.",
  "contribution": "Explored sensor-data acquisition, Python-driven LED outputs and remote access during the IoT laboratory work.",
  "outcome": "Demonstrated basic real-time sensor visualization and built familiarity with connected-device workflows.",
  "note": "Academic lab exercise. Separate from the IoT Home Security prototype already featured."
},
  {
  "id": "marble-run",
  "title": "Marble Run — Mechanical Design",
  "type": "Academic · Engineering design",
  "year": "Course project",
  "cover": "marble",
  "coverLabel": "PHYSICAL DESIGN / CAD",
  "groups": [
    "engineering"
  ],
  "summary": "Designed a marble path and lifting mechanism to apply mechanical design, motion, energy, and iterative prototyping fundamentals.",
  "tags": [
    "SolidWorks",
    "CAD",
    "Physics"
  ],
  "description": "An introductory engineering project using a physical marble-run design to explore motion, mechanical constraints and design iterations.",
  "challenge": "Guide a moving marble through a reliable path while balancing geometry, elevation and physical constraints.",
  "contribution": "Applied CAD and engineering-design principles to the course design and mechanical mechanism.",
  "outcome": "Built foundational experience in conceptual design, physical systems and iterative problem-solving.",
  "note": "Introductory academic engineering project."
},
  {
    id: 'fpga',
    title: 'FPGA Microprocessor Programming',
    type: 'Academic · Digital systems', year: '2023',
    cover: 'network', coverLabel: 'HARDWARE / COMPUTING',
    groups: ['engineering'],
    summary: 'Programmed a microprocessor on an FPGA board using hardware-description languages and Xilinx Vivado.',
    tags: ['FPGA', 'Vivado', 'VHDL / Verilog'],
    description: 'An academic microprocessor-design exercise exploring the connection between hardware architecture, logic design and software-oriented thinking.',
    challenge: 'Translate a processor concept into digital logic that can be programmed and examined on an FPGA development board.',
    contribution: 'Used Vivado and VHDL / Verilog to design and program a microprocessor architecture as part of an engineering course project.',
    outcome: 'Developed hands-on understanding of digital logic, embedded systems, and hardware-software integration.',
    note: 'Academic engineering exercise, as described on my LinkedIn profile.'
  },
];

// Feature professional work and strongest collaborative case studies first.
const projectPriority = ["financial-dashboard", "change-calendar", "leafscope", "dvp-climate", "emergency-ai", "findit", "snort", "road-deicing", "campus-network", "iot-security", "genai-risk", "idps-research", "ai-tictactoe", "maze-robot", "sensehat", "fpga", "marble-run"];
projects.sort((a, b) => projectPriority.indexOf(a.id) - projectPriority.indexOf(b.id));

const art = {
  data: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="48" y="30" width="326" height="188" rx="11" fill="#F5F8F7" stroke="#D9E5E3"/><rect x="48" y="30" width="326" height="31" rx="11" fill="#E4ECEB"/><rect x="48" y="50" width="326" height="11" fill="#E4ECEB"/><circle cx="64" cy="46" r="4" fill="#F47F70"/><circle cx="78" cy="46" r="4" fill="#EFB35E"/><circle cx="92" cy="46" r="4" fill="#47B6A1"/><rect x="65" y="78" width="76" height="48" rx="5" fill="#E3EBF6"/><path d="M75 108L91 94L105 101L129 84" stroke="#617FE6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="76" y="91" fill="#657C94" font-family="Arial" font-size="7">FORECAST</text><rect x="152" y="78" width="84" height="48" rx="5" fill="#E7F4EE"/><path d="M163 109L175 99L189 105L203 91L223 85" stroke="#3DB79D" stroke-width="3" stroke-linecap="round"/><text x="162" y="91" fill="#5D837A" font-family="Arial" font-size="7">ACTUALS</text><rect x="247" y="78" width="110" height="48" rx="5" fill="#FFF0EA"/><text x="263" y="94" fill="#A9786C" font-family="Arial" font-size="8">COST VARIANCE</text><text x="261" y="115" fill="#D36F56" font-family="Arial" font-size="15" font-weight="bold">↗</text><path d="M70 183L70 143M70 183H345" stroke="#C3D5D6"/><rect x="90" y="160" width="24" height="23" rx="3" fill="#A3BDF8"/><rect x="121" y="149" width="24" height="34" rx="3" fill="#5575D9"/><rect x="166" y="142" width="24" height="41" rx="3" fill="#A3BDF8"/><rect x="197" y="158" width="24" height="25" rx="3" fill="#5575D9"/><rect x="242" y="151" width="24" height="32" rx="3" fill="#A3BDF8"/><rect x="273" y="133" width="24" height="50" rx="3" fill="#5575D9"/><path d="M90 153L151 140L201 144L251 119L303 128L340 107" stroke="#F27F68" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="251" cy="119" r="4" fill="#F27F68"/><rect x="301" y="147" width="56" height="46" rx="5" fill="#E9EEEF" fill-opacity=".65"/></svg>`,
  calendar: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="75" y="30" width="269" height="180" rx="11" fill="#F7F9F6"/><rect x="75" y="30" width="269" height="41" rx="11" fill="#DDF1EA"/><rect x="75" y="60" width="269" height="11" fill="#DDF1EA"/><text x="97" y="57" fill="#32665A" font-size="12" font-family="Arial" font-weight="bold">Change + Incident Calendar</text><path d="M95 88H325" stroke="#DCE4E0"/><g fill="#96AAA3" font-size="9" font-family="Arial"><text x="102" y="83">M</text><text x="140" y="83">T</text><text x="178" y="83">W</text><text x="216" y="83">T</text><text x="254" y="83">F</text><text x="292" y="83">S</text></g><g stroke="#E3E8E5"><path d="M95 114H325M95 140H325M95 166H325M95 192H325"/><path d="M131 89V192M169 89V192M207 89V192M245 89V192M283 89V192"/></g><rect x="98" y="97" width="30" height="14" rx="3" fill="#9AD5C2"/><rect x="171" y="122" width="33" height="14" rx="3" fill="#F3B68B"/><rect x="247" y="148" width="34" height="15" rx="3" fill="#9AD5C2"/><rect x="286" y="174" width="34" height="15" rx="3" fill="#F3B68B"/><rect x="135" y="174" width="32" height="15" rx="3" fill="#D0DAF9"/><circle cx="353" cy="110" r="16" fill="#F5C49F"/><path d="M347 110L351 114L360 105" stroke="#784C3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M349 125L333 149" stroke="#F5C49F" stroke-width="2" stroke-dasharray="3 3"/></svg>`,
  ai: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><circle cx="211" cy="120" r="74" stroke="#7A82BB" stroke-opacity=".6" stroke-dasharray="3 5"/><circle cx="211" cy="120" r="50" fill="#414A7C" stroke="#8491D4"/><path d="M191 118C191 99 230 99 230 118C230 134 219 142 211 145C203 142 191 134 191 118Z" fill="#F5F0FA"/><path d="M199 118H223M204 127H217" stroke="#7379B7" stroke-width="3" stroke-linecap="round"/><g fill="#F4F0FA" stroke="#B8C6EE" stroke-width="1.5"><rect x="55" y="68" width="92" height="48" rx="7"/><rect x="276" y="65" width="92" height="48" rx="7"/><rect x="149" y="178" width="126" height="35" rx="7"/></g><g font-family="Arial" font-weight="bold" font-size="10" fill="#444A7F"><text x="73" y="86">AI CALLER</text><text x="70" y="101" font-size="8" font-weight="normal">scenario context</text><text x="293" y="83">BUILDING</text><text x="289" y="98" font-size="8" font-weight="normal">sensor evidence</text><text x="165" y="193">INCIDENT STATE</text><text x="178" y="205" font-size="8" font-weight="normal">structured handoff</text></g><path d="M148 94L161 100M260 102L274 91M210 169V179" stroke="#DCB9F1" stroke-width="3" stroke-linecap="round"/><circle cx="211" cy="44" r="6" fill="#F39389"/></svg>`,
  product: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="151" y="17" width="118" height="208" rx="18" fill="#101D30" stroke="#8DBCE3" stroke-width="2"/><rect x="159" y="27" width="102" height="185" rx="11" fill="#F6FAFB"/><rect x="184" y="31" width="52" height="8" rx="4" fill="#17283D"/><text x="172" y="64" font-family="Arial" fill="#264563" font-size="17" font-weight="bold">FindIT.</text><rect x="171" y="74" width="78" height="17" rx="5" fill="#E7EEF6"/><circle cx="181" cy="82" r="4" stroke="#8393A6"/><path d="M184 85L189 89" stroke="#8393A6"/><rect x="171" y="100" width="78" height="42" rx="5" fill="#DFEDF8"/><path d="M199 111H222L227 119L216 135H195L191 119Z" fill="#95BAD6"/><circle cx="210" cy="119" r="5" fill="#ECF4FB"/><rect x="171" y="148" width="78" height="42" rx="5" fill="#F5E7DE"/><path d="M190 158H228V176H190Z" fill="#E4A98D"/><path d="M195 158V153H222V158" stroke="#E4A98D" stroke-width="3"/><circle cx="301" cy="78" r="31" fill="#F5A996"/><text x="286" y="84" fill="#673E3E" font-size="16" font-family="Arial" font-weight="bold">UX</text><path d="M289 121L266 131" stroke="#C3D9E8" stroke-width="2" stroke-dasharray="4 4"/><rect x="85" y="143" width="73" height="39" rx="8" fill="#DFECF7"/><text x="94" y="160" font-size="9" fill="#3B6488" font-family="Arial">REPORT</text><text x="94" y="171" font-size="9" fill="#3B6488" font-family="Arial">& SEARCH ↗</text></svg>`,
  security: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="56" y="42" width="310" height="161" rx="10" fill="#0C1D27" stroke="#688896"/><rect x="56" y="42" width="310" height="27" rx="10" fill="#2D4858"/><rect x="56" y="60" width="310" height="9" fill="#2D4858"/><circle cx="73" cy="55" r="4" fill="#E78F80"/><circle cx="87" cy="55" r="4" fill="#EDC476"/><circle cx="101" cy="55" r="4" fill="#6DC8A5"/><g fill="#9AD4C1" font-size="10" font-family="monospace"><text x="76" y="92">$ snort -c snort.conf</text><text x="76" y="111">[+] engine: running</text><text x="76" y="130">[+] packets inspected</text><text x="76" y="149">[!] alert: rule matched</text></g><rect x="74" y="159" width="270" height="28" rx="4" fill="#2A4552"/><path d="M84 180L95 174L105 178L117 168L133 172L146 164L165 172L179 162L201 170L218 165L236 171L258 160L283 167L309 161L328 167" stroke="#FB957A" stroke-width="2.5" stroke-linecap="round"/><circle cx="328" cy="167" r="3" fill="#FB957A"/></svg>`,
  iot: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><path d="M122 109L210 44L298 109" stroke="#A9D9D0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M143 101V191H278V101" fill="#E9F7F2" stroke="#A9D9D0" stroke-width="3"/><rect x="192" y="136" width="40" height="55" rx="3" fill="#4C958E"/><rect x="156" y="120" width="24" height="25" rx="3" fill="#B7E0D5"/><rect x="244" y="120" width="24" height="25" rx="3" fill="#B7E0D5"/><path d="M210 84V72M195 77Q210 61 225 77M188 70Q210 47 232 70" stroke="#F2C9A5" stroke-width="3" stroke-linecap="round"/><circle cx="210" cy="95" r="9" fill="#EDAA89"/><circle cx="345" cy="93" r="27" fill="#B5EBDD"/><path d="M333 94L341 102L359 84" stroke="#357D74" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="66" y="120" width="78" height="50" rx="8" fill="#E2F5EF"/><g font-family="Arial" fill="#3B7770"><text x="77" y="140" font-size="10" font-weight="bold">SENSOR</text><text x="78" y="157" font-size="9">active ●</text></g><path d="M145 146L164 146M280 130L320 107" stroke="#A7CDBF" stroke-width="2" stroke-dasharray="5 4"/></svg>`,
  network: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><g stroke="#A9B7EE" stroke-width="2.5"><path d="M210 68L115 125M210 68L305 125M115 125L84 182M115 125L147 182M305 125L275 182M305 125L337 182"/></g><rect x="169" y="40" width="81" height="57" rx="8" fill="#E0E6FF"/><text x="178" y="61" fill="#4459A4" font-family="Arial" font-size="10" font-weight="bold">CAMPUS</text><text x="179" y="77" fill="#4459A4" font-family="Arial" font-size="9">CORE</text><g fill="#D9E6F7" stroke="#758FC8" stroke-width="2"><rect x="80" y="108" width="70" height="36" rx="7"/><rect x="270" y="108" width="70" height="36" rx="7"/><rect x="57" y="172" width="54" height="32" rx="6"/><rect x="120" y="172" width="54" height="32" rx="6"/><rect x="249" y="172" width="54" height="32" rx="6"/><rect x="311" y="172" width="54" height="32" rx="6"/></g><g fill="#3F5B95" font-size="10" font-family="Arial" text-anchor="middle"><text x="115" y="130">SWITCH</text><text x="305" y="130">SWITCH</text><text x="84" y="191">LAB</text><text x="147" y="191">OFFICE</text><text x="276" y="191">LIB</text><text x="338" y="191">WIFI</text></g></svg>`,
  research: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="111" y="38" width="198" height="169" rx="10" fill="#F3EBF2"/><rect x="127" y="58" width="165" height="32" rx="5" fill="#E6D8E5"/><text x="138" y="70" fill="#79577E" font-size="10" font-weight="bold" font-family="Arial">GEN AI RISK REVIEW</text><text x="138" y="82" fill="#9B819B" font-size="7" font-family="Arial">ASSESS · MITIGATE · REVIEW</text><g stroke="#E1D5E1"><path d="M127 109H292M127 136H292M127 164H292M127 192H292"/></g><g fill="#775A7C" font-size="9" font-family="Arial"><text x="129" y="101">Privacy</text><text x="129" y="129">Reliability</text><text x="129" y="156">Bias</text><text x="129" y="184">Security</text></g><rect x="220" y="95" width="66" height="11" rx="5" fill="#DA9C96"/><rect x="220" y="123" width="52" height="11" rx="5" fill="#DEB8A8"/><rect x="220" y="151" width="59" height="11" rx="5" fill="#C6A2C8"/><rect x="220" y="179" width="42" height="11" rx="5" fill="#A6BFD6"/><circle cx="318" cy="67" r="23" fill="#F0C0BB"/><path d="M318 56L331 80H305Z" stroke="#915F65" stroke-width="2.5"/><path d="M318 63V70M318 74V76" stroke="#915F65" stroke-width="2" stroke-linecap="round"/></svg>`
};


Object.assign(art, {
  leafscope: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="48" y="23" width="324" height="193" rx="13" fill="#ECF6ED" stroke="#A9D7B7"/><rect x="65" y="38" width="120" height="164" rx="10" fill="#D2EDDC"/><path d="M126 174C66 122 83 72 149 53C197 100 169 150 126 174Z" fill="#58AB7D"/><path d="M126 174C138 124 149 103 150 66M130 133L104 105M139 110L164 91" stroke="#E5FFE8" stroke-width="4" stroke-linecap="round"/><rect x="203" y="50" width="148" height="28" rx="7" fill="#D5E8DD"/><rect x="211" y="59" width="102" height="8" rx="4" fill="#82BFA1"/><rect x="203" y="91" width="148" height="21" rx="5" fill="#D9EADC"/><rect x="203" y="123" width="148" height="21" rx="5" fill="#D9EADC"/><rect x="203" y="155" width="148" height="21" rx="5" fill="#D9EADC"/><rect x="203" y="91" width="135" height="21" rx="5" fill="#67BB90"/><rect x="203" y="123" width="113" height="21" rx="5" fill="#83CCAA"/><rect x="203" y="155" width="88" height="21" rx="5" fill="#AADAC0"/><text x="209" y="105" font-family="Arial" font-size="10" fill="#255D45">MACRO F1 94.02%</text></svg>`,
  climate: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="28" y="24" width="364" height="196" rx="14" fill="#E6F0FA" stroke="#B4D1E6"/><path d="M48 161C119 100 163 182 225 112S335 115 377 75" stroke="#5F8DBE" stroke-width="28" opacity=".30"/><path d="M48 161C119 100 163 182 225 112S335 115 377 75" stroke="#3F83BC" stroke-width="8" stroke-dasharray="3 6"/><path d="M36 83L97 61L156 76L216 41L278 56L375 37" stroke="#8BA68C" stroke-width="5"/><path d="M44 202L104 170L162 192L229 158L301 175L380 135" stroke="#8BA68C" stroke-width="5"/><path d="M62 112L113 141L163 113L222 146L279 110L357 128" stroke="#E3B66C" stroke-width="4" stroke-dasharray="9 6"/><circle cx="225" cy="112" r="13" fill="#FFF" stroke="#3F83BC" stroke-width="4"/><path d="M218 112L223 118L234 105" stroke="#3F83BC" stroke-width="3"/><rect x="253" y="172" width="120" height="33" rx="8" fill="#F7FAFE"/><text x="263" y="193" fill="#39729A" font-family="Arial" font-weight="bold" font-size="11">RESILIENCE MODEL</text></svg>`,
  winter: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="41" y="34" width="338" height="175" rx="12" fill="#E8F4F8"/><path d="M40 191L120 99L198 191L280 99L380 191" stroke="#B3D9DF" stroke-width="15"/><path d="M38 186L382 186" stroke="#526A83" stroke-width="19"/><path d="M38 186L382 186" stroke="#F3EAD7" stroke-width="2" stroke-dasharray="18 13"/><g stroke="#6BA3CB" stroke-width="4" stroke-linecap="round"><path d="M107 52V103M83 65L131 90M83 90L131 65M293 50V108M268 64L318 93M268 93L318 64"/></g><g fill="#67B3CA"><circle cx="151" cy="145" r="6"/><circle cx="197" cy="132" r="6"/><circle cx="243" cy="150" r="6"/></g><text x="145" y="61" fill="#355C76" font-family="Arial" font-size="10">SALT · WATER · LAND</text></svg>`,
  tictactoe: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="93" y="20" width="234" height="200" rx="14" fill="#EDF0FC"/><g stroke="#9CABDF" stroke-width="5"><path d="M171 36V207M249 36V207M108 90H312M108 149H312"/></g><g stroke="#5677B5" stroke-width="7" stroke-linecap="round"><path d="M124 48L153 76M153 48L124 76M205 107L233 135M233 107L205 135M273 163L302 194M302 163L273 194"/></g><g stroke="#DE9F75" stroke-width="7"><circle cx="209" cy="61" r="16"/><circle cx="286" cy="118" r="16"/><circle cx="136" cy="180" r="16"/></g></svg>`,
  robot: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="50" y="25" width="320" height="190" rx="12" fill="#EEF2F8"/><path d="M78 176V65H150V112H219V54H344V182" stroke="#C5D1E0" stroke-width="18" stroke-linecap="round"/><rect x="150" y="128" width="117" height="48" rx="12" fill="#55749B"/><rect x="167" y="110" width="82" height="31" rx="9" fill="#84B5C0"/><circle cx="179" cy="182" r="18" fill="#253C56"/><circle cx="237" cy="182" r="18" fill="#253C56"/><circle cx="179" cy="182" r="7" fill="#BBCAD9"/><circle cx="237" cy="182" r="7" fill="#BBCAD9"/><path d="M267 150L301 142" stroke="#5AB49B" stroke-width="5" stroke-linecap="round"/><path d="M274 162L314 162" stroke="#5AB49B" stroke-width="4" stroke-linecap="round"/></svg>`,
  marble: `<svg viewBox="0 0 420 240" fill="none" aria-hidden="true"><rect x="36" y="23" width="348" height="194" rx="12" fill="#F3EFF9"/><path d="M75 78H320L90 119H340L97 164H336" stroke="#8B7CAC" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M75 78H320L90 119H340L97 164H336" stroke="#E7C5A2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="224" cy="119" r="11" fill="#DF967B"/><circle cx="224" cy="119" r="4" fill="#FFE6D8"/><path d="M97 164V199M336 164V199" stroke="#8B7CAC" stroke-width="7" stroke-linecap="round"/></svg>`
});

const grid = document.getElementById('project-grid');
const dialog = document.getElementById('project-dialog');
const dialogBody = document.getElementById('dialog-body');
const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
const allCount = document.querySelector('.filter-chip[data-filter="all"] span');
if(allCount) allCount.textContent = String(projects.length).padStart(2,'0');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function renderProjects(filter='all') {
  const visible = projects.filter(p => filter === 'all' || p.groups.includes(filter));
  grid.innerHTML = visible.map(p => `<article class="project-card" data-project="${p.id}">
    <div class="project-cover cover-${p.cover}"><span class="cover-corner">${escapeHTML(p.coverLabel)}</span><div class="project-visual">${art[p.cover]}</div></div>
    <div class="project-content"><div class="project-overline"><span>${escapeHTML(p.type)}</span><b>${escapeHTML(p.year)}</b></div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.summary)}</p><div class="card-tags">${p.tags.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div>${p.resources?.length ? `<a class="project-file-link" href="${escapeHTML(p.resources[0].href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(p.resources[0].label)} for ${escapeHTML(p.title)}">▧ &nbsp;${escapeHTML(p.resources[0].label)} <span aria-hidden="true">↗</span></a>` : ''}<button type="button" class="card-detail" data-open="${p.id}" aria-label="View details of ${escapeHTML(p.title)}">Explore project <span class="arrow" aria-hidden="true">↗</span></button></div>
  </article>`).join('');
  grid.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openProject(btn.dataset.open)));
}
function openProject(id) {
  const project = projects.find(item => item.id === id);
  if(!project) return;
  document.getElementById('dialog-type').textContent = `${project.type} / ${project.year}`;
  dialogBody.innerHTML = `<h2 id="dialog-title">${escapeHTML(project.title)}</h2><p class="dialog-description">${escapeHTML(project.description)}</p>
  <div class="dialog-block"><strong>The challenge</strong><p>${escapeHTML(project.challenge)}</p></div>
  <div class="dialog-block"><strong>My contribution</strong><p>${escapeHTML(project.contribution)}</p></div>
  <div class="dialog-block"><strong>Outcome / learning</strong><p>${escapeHTML(project.outcome)}</p></div>
  <div class="dialog-tool-tags">${project.tags.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div>
  ${project.resources?.length ? `<div class="dialog-resources"><strong>Project documents</strong><div class="dialog-resource-links">${project.resources.map(resource=>`<a href="${escapeHTML(resource.href)}" target="_blank" rel="noopener noreferrer"><span class="resource-kind">${escapeHTML(resource.type)}</span><span>${escapeHTML(resource.label)} ↗</span></a>`).join('')}</div></div>` : ''}
  ${project.caseStudy ? `<p class="dialog-case-link"><a href="${escapeHTML(project.caseStudy)}">Read full technical case study ↗</a></p>` : ''}
  <p class="dialog-note">${escapeHTML(project.note)}</p>`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}
function closeProject(){dialog.close();document.body.classList.remove('dialog-open');}
document.getElementById('dialog-close').addEventListener('click',closeProject);
dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
dialog.addEventListener('click',event => {if(event.target===dialog)closeProject();});
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active));});
  renderProjects(button.dataset.filter);
}));

const menuToggle=document.getElementById('menu-toggle');
const nav=document.getElementById('site-nav');
menuToggle.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(opened));menuToggle.setAttribute('aria-label',opened?'Close navigation menu':'Open navigation menu');});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

document.getElementById('year').textContent=new Date().getFullYear();
const progress=document.getElementById('reading-progress');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight; progress.style.width=(max>0?scrollY/max*100:0)+'%';}
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
const toast=document.getElementById('toast');let toastTimer;
function showToast(s){toast.textContent=s;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2500);}
document.getElementById('copy-email').addEventListener('click',async()=>{
  const email='Khurana.lokshita19@gmail.com';
  try{
    if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(email);}else{
      const field=document.createElement('textarea');field.value=email;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.focus();field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw Error('Cannot copy');
    }
    document.getElementById('copy-feedback').textContent='Copied!';showToast('Email address copied');setTimeout(()=>document.getElementById('copy-feedback').textContent='Copy address',2600);
  }catch(_){showToast('Use the email link above to get in touch');}
});
renderProjects();
