export type ProficiencyLevel = 'Hands-on' | 'Familiar with' | 'Currently Learning';

export type ProjectCategory =
  | 'All'
  | 'Automation & Mechatronics'
  | 'Embedded Systems'
  | 'Python & ML';

export type ProjectVisualKind =
  | 'gatemate'
  | 'flood-barrier'
  | 'esp32-dashboard'
  | 'driveguard'
  | 'nifty50';

export interface TechnicalInterest {
  id: string;
  index: string;
  title: string;
  proficiency: ProficiencyLevel;
  subtitle: string;
  summary: string;
  topics: string[];
  tools: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  visualKind: ProjectVisualKind;
  visualLabel: string;
  summary: string;
  context: string;
  implementation: string;
  highlights: { label: string; value: string }[];
  stack: string[];
  /** Optional repository URL; leave empty string if not published yet. */
  githubUrl: string;
}

export interface LearningArea {
  id: string;
  index: string;
  topic: string;
  focus: string;
  note: string;
}

export const PORTFOLIO_CONFIG = {
  profile: {
    name: 'Anup Jha',
    shortName: 'Anup',
    roleTitle: 'Aspiring Automation Engineer',
    location: 'Mira Bhayandar, Mumbai',
    email: 'anupjha908@gmail.com',
    phone: '+91 8356042625',
    degree: 'BE Mechanical & Mechatronics Engineering',
    degreeStatus: 'Pursuing',
    college: 'Thakur College of Engineering & Technology',
    cpi: '7.44',
    academics: [
      {
        title: 'BE — Mechanical & Mechatronics Engineering',
        institution: 'Thakur College of Engineering and Technology, Mumbai',
        meta: 'Pursuing · CPI: 7.44',
      },
      {
        title: 'Higher Secondary (Class XII)',
        institution: 'Shree L.R. Tiwari College of Science and Commerce',
        meta: '2024 · 70.67%',
      },
      {
        title: "Secondary School (Class X)",
        institution: "Queen Mary's High School",
        meta: '2022 · 85.20%',
      },
    ],
  },

  links: {
    resume: '/assets/aistudio/Anup_Jha_Resume_33e3cc53.pdf',
    github: 'https://github.com/AnupJha-ui',
    linkedin: 'https://www.linkedin.com/in/anup-jha-69862b387',
  },

  hero: {
    intro: "HELLO, I'M ANUP",
    title: 'ASPIRING AUTOMATION ENGINEER',
    description:
      'Mechanical & Mechatronics Engineering student exploring the intersection of automation, robotics, control systems and intelligent machines.',
    tagline: 'Building. Experimenting. Learning.',
  },

  marqueeTopics: [
    'MECHATRONICS',
    'INDUSTRIAL AUTOMATION',
    'ROBOTICS',
    'SOLIDWORKS',
    'CONTROL SYSTEMS',
    'EMBEDDED SYSTEMS',
    'SENSORS & ACTUATORS',
  ],

  about: {
    sectionNumber: '01',
    sectionLabel: 'About Me',
    headline:
      'Exploring how mechanics, electronics, and code come together in real-world machines.',
    paragraphs: [
      "I'm a Mechanical & Mechatronics Engineering student passionate about understanding how machines interact with the real world.",
      'My interests lie in industrial automation, robotics, control systems and embedded technologies. I enjoy exploring how mechanical systems, electronics and programming come together to create intelligent machines.',
      "Through academic and personal projects, I'm gradually building practical engineering skills and developing my understanding of automation and control.",
    ],
    confirmedSkills: [
      {
        group: 'Programming',
        items: ['Python', 'C', 'HTML', 'CSS'],
      },
      {
        group: 'Embedded & Hardware',
        items: ['Arduino', 'ESP32', 'Sensor Interfacing', 'Serial Communication (MCU–PC)'],
      },
      {
        group: 'Data, Vision & CAD',
        items: ['SolidWorks', 'NumPy & Pandas', 'Matplotlib & Seaborn', 'OpenCV & MediaPipe'],
      },
    ],
  },

  technicalInterests: [
    {
      id: 'industrial-automation',
      index: '01',
      title: 'Industrial Automation',
      proficiency: 'Currently Learning',
      subtitle: 'PLC Fundamentals, Automation Concepts, Sensors and Actuators',
      summary:
        'Studying how discrete factory logic, field sensors, and actuators coordinate automated sequences reliably. Applied basic sensing-to-actuator decision logic in academic hardware prototypes while building foundational PLC knowledge.',
      topics: [
        'PLC Fundamentals',
        'Automation Concepts',
        'Sensors and Actuators',
        'Signal-to-Output Decision Logic',
      ],
      tools: 'Sensors · Visual Indicators · Intro to Siemens TIA Portal',
    },
    {
      id: 'control-systems',
      index: '02',
      title: 'Control Systems',
      proficiency: 'Currently Learning',
      subtitle: 'PID Fundamentals, System Modelling, Feedback Control',
      summary:
        'Developing a grounded mathematical intuition for how dynamic physical systems respond to inputs, how feedback loops reduce error, and how mechanical models translate into controllable behavior.',
      topics: [
        'PID Fundamentals',
        'System Modelling',
        'Feedback Control',
        'Response & Stability Basics',
      ],
      tools: 'Control Theory Coursework · Python Modeling & Visualization',
    },
    {
      id: 'mechatronics-cad',
      index: '03',
      title: 'Mechatronics & CAD',
      proficiency: 'Familiar with',
      subtitle: 'Mechanical Design, SolidWorks, Engineering Design',
      summary:
        'Combining core mechanical engineering principles with actuator concepts and 3D CAD modeling to conceptualize practical mechanisms, housings, and electromechanical assemblies.',
      topics: [
        'Mechanical Design',
        'SolidWorks',
        'Engineering Design',
        'Mechanism Concept Modeling',
      ],
      tools: 'SolidWorks · Mechanical Engineering Fundamentals',
    },
    {
      id: 'embedded-systems',
      index: '04',
      title: 'Embedded Systems',
      proficiency: 'Hands-on',
      subtitle: 'ESP32, Arduino, Electronics and Microcontroller Fundamentals',
      summary:
        'Building practical hardware-software bridges using microcontrollers, sensors, BLE peripherals, and serial communication links to collect live measurements and drive physical outputs.',
      topics: [
        'ESP32 & Arduino Programming',
        'Sensor Interfacing',
        'Serial Communication (Microcontroller–PC)',
        'BLE Peripherals (16×2 LCD, Buzzer, Haptics)',
      ],
      tools: 'C · Python · Arduino · ESP32 · UART Serial · BLE',
    },
  ] satisfies TechnicalInterest[],

  projects: [
    {
      id: 'gate-mate',
      title: 'Gate Mate — Automated Parking Slot Detection',
      category: 'Automation & Mechatronics',
      status: 'Working Prototype',
      visualKind: 'gatemate',
      visualLabel: 'PROTOTYPE LOGIC SCHEMATIC',
      summary:
        'A mini automated parking system that detects parking slot occupancy in real time and indicates slot availability through LED status signals.',
      context:
        'Designed to address everyday parking space visibility by automating presence detection from sensing through decision logic and clear visual output.',
      implementation:
        'Interfaced presence sensors with microcontroller decision logic to evaluate slot state continuously and drive Red (occupied) and Green (available) LED indicators.',
      highlights: [
        { label: 'Project Scope', value: 'End-to-End Prototype' },
        { label: 'Sensing', value: 'Vehicle Presence' },
        { label: 'Occupied Signal', value: 'Red LED' },
        { label: 'Vacant Signal', value: 'Green LED' },
      ],
      stack: ['Sensors', 'Decision Logic', 'Microcontroller', 'LED Indicators'],
      // TODO: Add GitHub repo URL if published
      githubUrl: '',
    },
    {
      id: 'flood-control-barrier',
      title: 'Automatic Flood-Control Barrier',
      category: 'Automation & Mechatronics',
      status: 'Academic Concept',
      visualKind: 'flood-barrier',
      visualLabel: 'SOLIDWORKS CONCEPT MODEL',
      summary:
        'An academic mini-project focused on designing an automatic flood-control barrier using SolidWorks and exploring a water-level / pressure-based gate mechanism.',
      context:
        'Explored passive and sensor-assisted mechanical geometry capable of responding to rising water levels to form a protective barrier.',
      implementation:
        'Developed the structural geometry and actuating gate linkage in SolidWorks as a conceptual engineering design study prior to physical prototyping.',
      highlights: [
        { label: 'Project Stage', value: 'CAD & Mechanism Concept' },
        { label: 'Primary Tool', value: 'SolidWorks' },
        { label: 'Trigger Study', value: 'Water-Level / Pressure' },
        { label: 'Focus', value: 'Mechanical Design' },
      ],
      stack: ['SolidWorks', 'Mechanical Design', 'Mechanism Study'],
      // TODO: Add GitHub / GrabCAD URL if published
      githubUrl: '',
    },
    {
      id: 'esp32-sensor-dashboard',
      title: 'ESP32 Real-Time Sensor Dashboard',
      category: 'Embedded Systems',
      status: 'Hardware & Python Project',
      visualKind: 'esp32-dashboard',
      visualLabel: 'SERIAL TELEMETRY FLOW',
      summary:
        'A real-time sensor monitoring dashboard interfacing ESP32 hardware with a Python backend for continuous data acquisition and graphical visualization.',
      context:
        'Created to connect raw microcontroller sensor output directly to a desktop software pipeline for live inspection and logging.',
      implementation:
        'Established continuous UART serial communication between the ESP32 and a Python script to parse incoming readings, log them, and display live graphical plots.',
      highlights: [
        { label: 'Controller', value: 'ESP32' },
        { label: 'Link', value: 'UART Serial (MCU–PC)' },
        { label: 'Backend', value: 'Python' },
        { label: 'Output', value: 'Live Data Logging & Plots' },
      ],
      stack: ['ESP32', 'Python', 'Serial Communication', 'Data Visualization'],
      // TODO: Add GitHub repo URL if published
      githubUrl: '',
    },
    {
      id: 'driveguard',
      title: 'DriveGuard — Drowsiness & Attention Monitor',
      category: 'Embedded Systems',
      status: 'Completed Project',
      visualKind: 'driveguard',
      visualLabel: 'VISION + BLE HARDWARE FLOW',
      summary:
        'Computer-vision driver monitoring system using Python, OpenCV, and MediaPipe facial landmarks paired with an ESP32 over BLE to trigger hardware alerts.',
      context:
        'Built to explore how real-time computer vision cues can drive physical embedded alert hardware for driver attention awareness.',
      implementation:
        'Computed Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) from MediaPipe landmarks for smartphone monitoring, transmitting alert states over BLE to an ESP32 driving a 16×2 LCD, buzzer, and vibration motor.',
      highlights: [
        { label: 'Vision Metrics', value: 'EAR & MAR Ratios' },
        { label: 'Wireless Link', value: 'Bluetooth Low Energy' },
        { label: 'Controller', value: 'ESP32' },
        { label: 'Alert Hardware', value: '16×2 LCD, Buzzer, Motor' },
      ],
      stack: ['Python', 'OpenCV', 'MediaPipe', 'ESP32 BLE', 'C'],
      // TODO: Add GitHub repo URL if published
      githubUrl: '',
    },
    {
      id: 'nifty-50-prediction',
      title: 'NIFTY 50 Stock Price Prediction Model',
      category: 'Python & ML',
      status: 'Python & ML Project',
      visualKind: 'nifty50',
      visualLabel: 'REGRESSION ANALYSIS PIPELINE',
      summary:
        'A regression-based machine learning study in Python analyzing historical NIFTY 50 market data to explore preprocessing and price movement trends.',
      context:
        'Developed to practice structured data cleaning, feature preparation, statistical reasoning, and regression modeling on real time-series datasets.',
      implementation:
        'Cleaned historical datasets and handled missing values with Pandas and NumPy, trained regression models, and plotted trend behavior using Matplotlib and Seaborn.',
      highlights: [
        { label: 'Approach', value: 'Regression Modeling' },
        { label: 'Data Prep', value: 'Pandas & NumPy' },
        { label: 'Visualization', value: 'Matplotlib & Seaborn' },
        { label: 'Dataset', value: 'Historical NIFTY 50' },
      ],
      stack: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
      // TODO: Add GitHub repo URL if published
      githubUrl: '',
    },
  ] satisfies PortfolioProject[],

  currentlyExploring: [
    {
      id: 'plc-programming',
      index: '01',
      topic: 'PLC Programming',
      focus: 'Ladder Logic & State Sequences',
      note: 'Learning structured industrial control logic, input/output mapping, timers, counters, and interlock safety principles.',
    },
    {
      id: 'siemens-tia',
      index: '02',
      topic: 'Siemens TIA Portal',
      focus: 'Automation Engineering Environment',
      note: 'Exploring hardware configuration, ladder block workflows, and simulated PLC tag diagnostics.',
    },
    {
      id: 'industrial-robotics',
      index: '03',
      topic: 'Industrial Robotics',
      focus: 'Kinematics & Manipulator Basics',
      note: 'Studying coordinate frames, degrees of freedom, end-effector concepts, and motion sequencing.',
    },
    {
      id: 'control-systems',
      index: '04',
      topic: 'Control Systems',
      focus: 'Feedback Loops & PID Fundamentals',
      note: 'Strengthening fundamentals in system modeling, transfer functions, steady-state error, and PID behavior.',
    },
    {
      id: 'embedded-systems',
      index: '05',
      topic: 'Embedded Systems',
      focus: 'Microcontroller & Sensor Integration',
      note: 'Expanding hands-on C and Python workflows across ESP32, Arduino, serial communication, and peripheral interfacing.',
    },
  ] satisfies LearningArea[],

  contact: {
    heading: "LET'S CONNECT",
    subtitle:
      'Interested in engineering, automation and opportunities to learn, build and collaborate.',
    availability: [
      'Open to internships',
      'Open to entry-level opportunities',
      'Interested in engineering collaborations',
    ],
    inquiryScopes: [
      'Internship Opportunity',
      'Entry-Level Engineering Role',
      'Engineering Project Collaboration',
      'General Inquiry',
    ],
  },
} as const;
