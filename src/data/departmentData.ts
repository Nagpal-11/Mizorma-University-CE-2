import { ProjectItem, AlumniItem, AchievementItem, FacultyItem, ResearchLab, PlacementStatistic, RecruiterPartner, RecruiterTestimonial, GalleryItem, DepartmentBuzzPost } from '../types';

export const DEPARTMENT_INFO = {
  name: 'Department of Computer Engineering',
  school: 'School of Engineering & Technology (SET)',
  university: 'Mizoram University (MZU)',
  type: 'A Central University (Accredited NAAC Grade "A")',
  location: 'Tanhril, Aizawl, Mizoram - 796004, India',
  establishedYear: 2007,
  tagline: 'Engineering the Computational Frontier from the Hills of Mizoram',
  description: 'The Department of Computer Engineering at Mizoram University is a premier center of technical excellence in Northeast India. We cultivate industry-ready software engineers, machine learning researchers, and systems architects through rigorous curriculum, hands-on labs, hackathons, and high-impact regional innovations.',
  highlights: [
    { label: 'Highest Package', value: '₹32.4 LPA', subtext: 'International / Product Tier' },
    { label: 'Placement Rate', value: '94.2%', subtext: 'Consistent Track Record' },
    { label: 'Average Package', value: '₹8.8 LPA', subtext: 'Core Engineering & IT' },
    { label: 'Alumni Network', value: '1,400+', subtext: 'At Google, Microsoft, Amazon & Startups' },
    { label: 'Funded Research', value: '₹4.8 Cr+', subtext: 'DST, MeitY & SERB Projects' },
    { label: 'Patents & Papers', value: '180+', subtext: 'Indexed in IEEE, Springer & ACM' },
  ],
  tnpContacts: {
    facultyCoordinator: 'Dr. Lalhmingliana, Ph.D.',
    designation: 'Head & T&P Faculty Lead, Dept. of Computer Engineering',
    email: 'tnp.cse@mzu.edu.in',
    alternateEmail: 'hod.cse@mzu.edu.in',
    phone: '+91 389 2330654 / +91 94361 45890',
    address: 'School of Engineering & Technology, Mizoram University, Tanhril, Aizawl, Mizoram 796004',
    studentCoordinators: [
      { name: 'David Lalthanzuala', role: 'Head Student Coordinator (Final Year B.Tech)', phone: '+91 98623 41102', email: 'david.cse21@mzu.edu.in' },
      { name: 'Priyanka Sharma', role: 'Corporate Relations Lead (Final Year B.Tech)', phone: '+91 97740 58921', email: 'priyanka.cse21@mzu.edu.in' },
    ]
  }
};

export const PLACEMENT_STATS: PlacementStatistic[] = [
  {
    year: '2024-25',
    highestPackageLPA: 32.4,
    averagePackageLPA: 9.1,
    medianPackageLPA: 8.2,
    placementRatePercentage: 95.8,
    totalOffers: 84,
    participatingCompanies: 38,
  },
  {
    year: '2023-24',
    highestPackageLPA: 28.5,
    averagePackageLPA: 8.6,
    medianPackageLPA: 7.8,
    placementRatePercentage: 93.4,
    totalOffers: 79,
    participatingCompanies: 34,
  },
  {
    year: '2022-23',
    highestPackageLPA: 24.0,
    averagePackageLPA: 7.9,
    medianPackageLPA: 7.2,
    placementRatePercentage: 91.5,
    totalOffers: 72,
    participatingCompanies: 31,
  },
  {
    year: '2021-22',
    highestPackageLPA: 19.5,
    averagePackageLPA: 7.1,
    medianPackageLPA: 6.5,
    placementRatePercentage: 88.0,
    totalOffers: 65,
    participatingCompanies: 28,
  }
];

export const RECRUITER_PARTNERS: RecruiterPartner[] = [
  { name: 'Google', tier: 'Dream / Super-Dream', category: 'Product & Cloud', rolesHired: ['Software Engineer', 'Cloud Solution Associate'], hiringSince: '2019', logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80' },
  { name: 'Microsoft', tier: 'Dream / Super-Dream', category: 'Enterprise Tech', rolesHired: ['Support Engineer', 'SDE-I', 'Cloud Architect'], hiringSince: '2020', logo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=120&auto=format&fit=crop&q=80' },
  { name: 'Amazon', tier: 'Dream / Super-Dream', category: 'E-Commerce & AWS', rolesHired: ['Software Dev Engineer', 'Cloud Support Associate', 'Data Engineer'], hiringSince: '2021', logo: 'https://images.unsplash.com/photo-1523474255658-4af61b168344?w=120&auto=format&fit=crop&q=80' },
  { name: 'Oracle', tier: 'Dream / Super-Dream', category: 'Database & Cloud', rolesHired: ['Application Developer', 'Cloud Consultant'], hiringSince: '2021', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80' },
  { name: 'Atlassian', tier: 'Dream / Super-Dream', category: 'Dev Tools & Collaboration', rolesHired: ['Associate SDE', 'Site Reliability Engineer'], hiringSince: '2022', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80' },
  { name: 'Cisco Systems', tier: 'Dream / Super-Dream', category: 'Networking & Security', rolesHired: ['Network Software Engineer', 'Security Analyst'], hiringSince: '2021', logo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&auto=format&fit=crop&q=80' },
  { name: 'Tata Consultancy Services (TCS)', tier: 'Global IT', category: 'Digital & Ninja / Prime', rolesHired: ['TCS Digital Engineer', 'TCS Prime Innovator', 'Systems Engineer'], hiringSince: '2012', logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80' },
  { name: 'Infosys', tier: 'Global IT', category: 'Specialist Programmer / SE', rolesHired: ['Specialist Programmer (SP)', 'Digital Specialist Engineer (DSE)'], hiringSince: '2013', logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&auto=format&fit=crop&q=80' },
  { name: 'Wipro Technologies', tier: 'Global IT', category: 'Turbo & Elite', rolesHired: ['Project Engineer', 'Turbo Developer', 'AI Solutions Associate'], hiringSince: '2014', logo: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=120&auto=format&fit=crop&q=80' },
  { name: 'Cognizant (CTS)', tier: 'Global IT', category: 'GenC Next & Elevate', rolesHired: ['GenC Next Full-Stack', 'Programmer Analyst'], hiringSince: '2016', logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&auto=format&fit=crop&q=80' },
  { name: 'Tech Mahindra', tier: 'Core Engineering', category: 'Telecom & AI', rolesHired: ['Associate Software Engineer', 'Network Security Analyst'], hiringSince: '2017', logo: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=120&auto=format&fit=crop&q=80' },
  { name: 'Zoho Corporation', tier: 'Core Engineering', category: 'SaaS & Web', rolesHired: ['Member Technical Staff', 'Product Developer'], hiringSince: '2020', logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120&auto=format&fit=crop&q=80' },
  { name: 'C-DAC & NIC', tier: 'Research & PSUs', category: 'Govt Research & High Computing', rolesHired: ['Project Engineer', 'Scientific Officer'], hiringSince: '2015', logo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&auto=format&fit=crop&q=80' },
  { name: 'Thoughtworks', tier: 'Core Engineering', category: 'Modern Tech Consultancy', rolesHired: ['Graduate Consultant Developer', 'QA Automation'], hiringSince: '2022', logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=120&auto=format&fit=crop&q=80' },
  { name: 'LTI Mindtree', tier: 'Global IT', category: 'Cloud & Digital', rolesHired: ['Software Engineer', 'Cloud Developer'], hiringSince: '2018', logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=120&auto=format&fit=crop&q=80' },
  { name: 'Capgemini', tier: 'Global IT', category: 'Engineering & R&D', rolesHired: ['Senior Analyst', 'Full Stack Developer'], hiringSince: '2019', logo: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=120&auto=format&fit=crop&q=80' }
];

export const RECRUITER_TESTIMONIALS: RecruiterTestimonial[] = [
  {
    id: 'rec-01',
    recruiterName: 'Vikramaditya Sengupta',
    designation: 'Director of University Talent Acquisition',
    company: 'Tata Consultancy Services (TCS)',
    companyTier: 'Global IT & Consulting',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    batchHired: '2023, 2024 & 2025 Batches',
    rolesHired: ['TCS Prime Innovator', 'TCS Digital Engineer', 'Systems Architect'],
    feedback: 'Mizoram University CSE graduates consistently demonstrate an exceptional foundation in Data Structures, Algorithms, and Distributed Systems. Their aptitude in our TCS Prime and Digital coding assessments has been remarkably high. What sets them apart is their grit, collaborative mindset, and immediate readiness to contribute to production-grade microservices on day one.',
    keyStrength: 'Distributed Systems & Algorithmic Rigor',
    rating: 5,
    location: 'Kolkata / Bangalore Hub',
    verifiedPartner: true,
  },
  {
    id: 'rec-02',
    recruiterName: 'Dr. Shalini Ramanathan',
    designation: 'Vice President, Cloud & AI Engineering',
    company: 'Thoughtworks',
    companyTier: 'Tier-1 Product',
    companyLogo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    batchHired: '2024 & 2025 Batches',
    rolesHired: ['Graduate Consultant Developer', 'DevOps & Cloud Engineer'],
    feedback: 'We have been immensely impressed by the practical, hands-on engineering caliber of MZU students. Their exposure to modern open-source stacks—like Rust, PyTorch, Docker, and Kubernetes—during their undergraduate capstone projects enables them to clear our rigorous pair programming and architectural rounds effortlessly.',
    keyStrength: 'Clean Code, Modern Toolchains & Fast Onboarding',
    rating: 5,
    location: 'Bangalore & Hyderabad',
    verifiedPartner: true,
  },
  {
    id: 'rec-03',
    recruiterName: 'Anand Kumar Varma',
    designation: 'Senior Lead Technical Recruiter',
    company: 'Infosys Limited',
    companyTier: 'Global IT & Consulting',
    companyLogo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    batchHired: '2022 - 2025 Batches',
    rolesHired: ['Specialist Programmer (SP)', 'Digital Specialist Engineer (DSE)'],
    feedback: 'The placement cell at Mizoram University runs one of the most organized and transparent campus drives in Northeast India. Candidates selected for our high-differential Specialist Programmer band consistently top the post-induction benchmark tests at Mysore campus. Highly recommended for any engineering organization looking for serious technical talent.',
    keyStrength: 'High-Impact Problem Solving & Professional Discipline',
    rating: 5,
    location: 'Mysore & Chennai Development Centers',
    verifiedPartner: true,
  },
  {
    id: 'rec-04',
    recruiterName: 'Priyanka Deshmukh',
    designation: 'Head of Engineering Hiring',
    company: 'Zoho Corporation',
    companyTier: 'Enterprise Tech',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
    batchHired: '2023 & 2024 Batches',
    rolesHired: ['Member Technical Staff (MTS)', 'Product Developer'],
    feedback: 'At Zoho, we value raw problem-solving capability and first-principles thinking over rote memorization. MZU CSE students stood out in our multi-round systems programming tests. Their deep appreciation of operating system internals, database engines, and full-stack architecture makes them natural product builders.',
    keyStrength: 'First-Principles Engineering & Product Craft',
    rating: 5,
    location: 'Chennai & Tenkasi Campuses',
    verifiedPartner: true,
  },
  {
    id: 'rec-05',
    recruiterName: 'Dr. Debashis Mukherjee',
    designation: 'Chief Scientist & High Performance Computing Lead',
    company: 'C-DAC (Centre for Development of Advanced Computing)',
    companyTier: 'R&D / PSU',
    companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    batchHired: '2023 - 2025 Batches',
    rolesHired: ['Project Engineer - High Performance Computing', 'Scientific Officer'],
    feedback: 'MZU’s state-of-the-art NVIDIA AI and High Performance Computing lab gives students an unmatched advantage. The researchers we hired for our national supercomputing initiatives were already familiar with CUDA parallel programming, MPI, and Linux kernel customization. It is rare to see this level of systems proficiency in undergraduate programs.',
    keyStrength: 'HPC, Parallel Computing & Applied AI Research',
    rating: 5,
    location: 'Pune & Kolkata Innovation Centers',
    verifiedPartner: true,
  },
  {
    id: 'rec-06',
    recruiterName: 'Rajeev Nambiar',
    designation: 'Associate Vice President - Talent Acquisition',
    company: 'Cognizant (CTS)',
    companyTier: 'Global IT & Consulting',
    companyLogo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=120&auto=format&fit=crop&q=80',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    batchHired: '2022, 2023, 2024 & 2025',
    rolesHired: ['GenC Next Full Stack', 'GenC Elevate Cloud Associate'],
    feedback: 'We have maintained an uninterrupted campus recruitment partnership with Mizoram University for years. The students exhibit exemplary professional etiquette, adaptability, and high retention rates in enterprise client projects. Their Training and Placement division coordinates virtual and on-site drives with absolute efficiency.',
    keyStrength: 'Enterprise Cloud Agility & Professionalism',
    rating: 5,
    location: 'Coimbatore & Kolkata Hubs',
    verifiedPartner: true,
  }
];

export const STUDENT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    title: 'MizoVani: Transformer-based Mizo Speech & NLP Translation Engine',
    category: 'Regional Impact',
    abstract: 'An end-to-end multi-modal neural translation and text-to-speech engine fine-tuned for low-resource Northeast Indian languages with a primary focus on Mizo dialect nuances.',
    description: 'Developed using PyTorch, Whisper, and fine-tuned LLaMA architectures, MizoVani enables automatic real-time translation between English, Hindi, and Mizo languages. The model handles tonal variations in spoken Mizo and powers public health information kiosks across rural Mizoram.',
    year: '2024-2025',
    team: ['Lalnunpuia Ralte', 'Zonunsanga', 'Anurag Verma', 'Esther Lalremruati'],
    supervisor: 'Dr. Lalthlamuana, Associate Professor',
    techStack: ['PyTorch', 'HuggingFace', 'FastAPI', 'React', 'Docker', 'CUDA'],
    githubUrl: 'https://github.com/mzu-cse/mizo-nlp-engine',
    liveDemoUrl: 'https://mizovani-demo.mzu.edu.in',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    featured: true,
    award: '1st Prize - Smart India Hackathon Regional & DST Northeast Tech Award',
    metrics: [
      { label: 'BLEU Score', value: '38.4' },
      { label: 'Vocabulary', value: '45,000+' },
      { label: 'Latency', value: '< 180ms' }
    ]
  },
  {
    id: 'proj-02',
    title: 'TerraGuard: IoT & GIS-Powered Hill Terrain Landslide Early Warning Grid',
    category: 'IoT & Robotics',
    abstract: 'A distributed sensor network deployed across hill slopes in Aizawl using LoRaWAN and edge AI to predict soil displacement and torrential rain flash-risk.',
    description: 'Combining geotechnical tiltmeters, pore-water pressure sensors, and ESP32 nodes connected via long-range LoRaWAN, TerraGuard analyzes live soil shear patterns against historical precipitation data with random forest regression models.',
    year: '2024',
    team: ['K. Lalduhawma', 'Sneha Roy', 'R. Malsawmtluanga'],
    supervisor: 'Prof. R. Chawngthankhuma',
    techStack: ['ESP32', 'LoRaWAN', 'Python', 'TimescaleDB', 'Grafana', 'TensorFlow Lite'],
    githubUrl: 'https://github.com/mzu-cse/terraguard-iot',
    liveDemoUrl: 'https://terraguard.aizawl-smartcity.in',
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?w=800&auto=format&fit=crop&q=80',
    featured: true,
    award: 'National Disaster Resilience Innovation Grant',
    metrics: [
      { label: 'Nodes Active', value: '32 Nodes' },
      { label: 'Prediction Lead', value: '4.5 Hours' },
      { label: 'Uptime', value: '99.9%' }
    ]
  },
  {
    id: 'proj-03',
    title: 'AegisCache: High-Throughput Memory-Tier Distributed Key-Value Store in Rust',
    category: 'Systems & Cloud',
    abstract: 'A distributed, lock-free caching engine with custom Raft consensus, Raft log compaction, and kernel-bypass eBPF network acceleration.',
    description: 'Engineered for sub-millisecond p99 latency in cloud-native microservices. Implements custom memory arenas to completely eliminate garbage collection pauses and handles over 850,000 requests/second per node on modest x86 hardware.',
    year: '2024',
    team: ['Abhishek Kumar', 'Lalramnghaka', 'Siddharth Sen'],
    supervisor: 'Dr. Amitav Baruah',
    techStack: ['Rust', 'Tokio', 'eBPF', 'gRPC', 'Prometheus', 'Linux Kernel Internals'],
    githubUrl: 'https://github.com/mzu-cse/aegis-cache',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    featured: true,
    metrics: [
      { label: 'Throughput', value: '850K req/s' },
      { label: 'p99 Latency', value: '0.42 ms' },
      { label: 'Memory Footprint', value: '18 MB' }
    ]
  },
  {
    id: 'proj-04',
    title: 'BambooVision: Deep Learning Mobile Phenotyping for Northeast Forest Yield',
    category: 'AI & ML',
    abstract: 'Computer vision framework for automated disease detection, maturity grading, and biomass estimation of Northeast indigenous bamboo varieties.',
    description: 'Trained on 25,000+ localized drone and camera images across Mizoram forest reserves using YOLOv8 and Vision Transformers. Enables offline edge inference on low-cost smartphones for foresters and bamboo farmers.',
    year: '2024',
    team: ['Malsawmkima', 'Deepika Das', 'Lalrinawma Chenkual'],
    supervisor: 'Dr. C. Lalengmawia',
    techStack: ['PyTorch', 'YOLOv8', 'Flutter', 'ONNX Runtime', 'OpenCV'],
    githubUrl: 'https://github.com/mzu-cse/bamboovision',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80',
    award: 'AgriTech Best Innovation by Ministry of DoNER',
    metrics: [
      { label: 'Accuracy', value: '96.8%' },
      { label: 'Classes Detected', value: '14 Species' },
      { label: 'On-device FPS', value: '42 FPS' }
    ]
  },
  {
    id: 'proj-05',
    title: 'ChainCert: Zero-Knowledge Decentralized Degree & Transcript Verification',
    category: 'Web3 & Security',
    abstract: 'An enterprise zk-SNARK blockchain platform allowing instant, cryptographically verifiable proof of academic degrees without exposing student personal IDs.',
    description: 'Built on Polygon zkEVM with Solidity smart contracts and Circom zero-knowledge circuits. Integrated into MZU examination division to issue tamper-proof verifiable digital degrees directly to graduating batches.',
    year: '2023-2024',
    team: ['T. Lalchhanhima', 'Rohan Sengupta', 'Nancy Lalruatdiki'],
    supervisor: 'Dr. Lalhmingliana',
    techStack: ['Solidity', 'Circom (zk-SNARKs)', 'Next.js', 'Ethers.js', 'IPFS'],
    githubUrl: 'https://github.com/mzu-cse/chaincert-mzu',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
    metrics: [
      { label: 'Gas Cost/Issue', value: '$0.004' },
      { label: 'Verify Time', value: '< 1 sec' },
      { label: 'Degrees Issued', value: '1,200+' }
    ]
  },
  {
    id: 'proj-06',
    title: 'SkyMedic: Autonomous Hill-Terrain UAV Delivery Dispatch & Telemetry',
    category: 'IoT & Robotics',
    abstract: 'Autonomous flight routing software and secure telemetry bridge for medical payload delivery across remote roadless valleys in Mizoram.',
    description: 'Utilizes ArduPilot, QGroundControl, ROS2, and 4G/LTE failover telemetry to calculate terrain-following trajectories over high elevation changes and mountain wind gusts.',
    year: '2023-2024',
    team: ['Benjamin Lalbiakzuala', 'Vikram Choudhury', 'Lalhriatpuia'],
    supervisor: 'Dr. Lalthlamuana',
    techStack: ['ROS2', 'C++', 'Python', 'PX4 Autopilot', 'WebRTC', 'MQTT'],
    githubUrl: 'https://github.com/mzu-cse/skymedic-uav',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80',
    metrics: [
      { label: 'Max Range', value: '35 km' },
      { label: 'Payload', value: '2.5 kg' },
      { label: 'Failover Rate', value: '100%' }
    ]
  },
  {
    id: 'proj-07',
    title: 'NeuroMizo: Low-Cost EEG Brain-Computer Interface for Assistive Typing',
    category: 'AI & ML',
    abstract: 'A neural signal classification framework translating P300 and SSVEP brain waves into text characters for motor-impaired patients in Northeast India.',
    description: 'Using lightweight 8-channel EEG dry headsets and spatial filtering with Riemannian geometry classifiers, NeuroMizo enables users to communicate and control smart appliances through intentional focus.',
    year: '2024-2025',
    team: ['Lalhmangaiha', 'Debolina Ray', 'Samuel Lalawmpuia'],
    supervisor: 'Dr. Amitav Baruah',
    techStack: ['Python', 'MNE-Python', 'PyTorch', 'BrainFlow', 'React UI', 'WebSockets'],
    githubUrl: 'https://github.com/mzu-cse/neuromizo-bci',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&auto=format&fit=crop&q=80',
    award: 'Best Assistive Tech Demo - IEEE Northeast Bio-Informatics Track',
    metrics: [
      { label: 'Accuracy', value: '92.4%' },
      { label: 'Typing Speed', value: '18 WPM' },
      { label: 'Hardware Cost', value: '< ₹12,000' }
    ]
  },
  {
    id: 'proj-08',
    title: 'HydraGrid: Autonomous Peer-to-Peer Solar Microgrid Trading on Hedera Hashgraph',
    category: 'Web3 & Security',
    abstract: 'Decentralized local energy marketplace allowing remote hill village microgrids with solar rooftops to autonomously trade surplus kilowatt-hours.',
    description: 'Deploys smart contract automations on Hedera Hashgraph and ESP32 smart meters to enable sub-penny transaction settlements without requiring persistent cellular broadband.',
    year: '2024',
    team: ['C. Lalremtluanga', 'Aakash Sharma', 'Flora Lalbiakdiki'],
    supervisor: 'Dr. Lalhmingliana',
    techStack: ['Hedera SDK', 'Node.js', 'Solidity', 'ESP32 Modbus', 'TypeScript', 'Tailwind'],
    githubUrl: 'https://github.com/mzu-cse/hydragrid-p2p',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80',
    metrics: [
      { label: 'Settlement Latency', value: '1.2 sec' },
      { label: 'Energy Saved', value: '28.4 MWh' },
      { label: 'Participating Households', value: '45 Units' }
    ]
  },
  {
    id: 'proj-09',
    title: 'BioWatch Northeast: Acoustic Edge-AI Bird & Insect Bioacoustics Classifier',
    category: 'Regional Impact',
    abstract: 'Solar-powered ruggedized audio recorders with Coral Edge TPUs deployed across Dampa Tiger Reserve for automated wildlife population monitoring.',
    description: 'Leverages Mel-spectrogram transformer backbones optimized for 8-bit quantized execution. Identifies 120+ endangered avian and amphibian species in real time and streams telemetry over satellite IoT.',
    year: '2024-2025',
    team: ['Lalremsanga', 'Sunil Gogoi', 'Lalthanmawii'],
    supervisor: 'Dr. C. Lalengmawia',
    techStack: ['Coral Edge TPU', 'TensorFlow Lite', 'Python', 'Iridium Satellite SBD', 'FastAPI'],
    githubUrl: 'https://github.com/mzu-cse/biowatch-northeast',
    image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=800&auto=format&fit=crop&q=80',
    award: 'Conservation Tech Grant by Ministry of Environment, Forest & Climate Change',
    metrics: [
      { label: 'Species Cataloged', value: '128' },
      { label: 'Solar Battery Life', value: '60 Days' },
      { label: 'F1 Score', value: '0.94' }
    ]
  }
];

export const ALUMNI_DIRECTORY: AlumniItem[] = [
  {
    id: 'alumni-01',
    name: 'Lalmuanpuia Ralte',
    batch: 'Batch of 2016',
    program: 'B.Tech CSE',
    currentRole: 'Senior Staff Software Engineer',
    company: 'Google',
    category: 'Big Tech & Enterprises',
    location: 'Mountain View, CA, USA / Bangalore',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'MZU CSE gave us the computational fundamentals and problem-solving grit that stands shoulder to shoulder with the best tech minds globally.',
    achievements: ['Core contributor to Google Cloud Spanner distributed subsystem', 'Published 4 distributed systems papers', 'Mentors MZU students every semester'],
    pastCompanies: ['Amazon AWS', 'Oracle']
  },
  {
    id: 'alumni-02',
    name: 'Debasmita Mukherjee',
    batch: 'Batch of 2018',
    program: 'B.Tech CSE',
    currentRole: 'Senior Machine Learning Scientist',
    company: 'Microsoft Research',
    category: 'Big Tech & Enterprises',
    location: 'Hyderabad, India',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'The research labs and dedicated faculty at MZU ignited my passion for natural language processing and transformer architectures.',
    achievements: ['Lead researcher on Multilingual Copilot models', 'Authored 6 top-tier ACL & EMNLP papers', 'Invited keynote speaker at PyCon India'],
    pastCompanies: ['Samsung R&D', 'IIT Kharagpur Researcher']
  },
  {
    id: 'alumni-03',
    name: 'H. Laldinpuia',
    batch: 'Batch of 2017',
    program: 'B.Tech CSE',
    currentRole: 'Founder & Chief Technology Officer',
    company: 'ZomaTech Solutions',
    category: 'Founders & Leaders',
    location: 'Aizawl & Bangalore',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'Starting a tech firm from Northeast India was made possible because MZU CSE students possess immense talent, hustle, and code mastery.',
    achievements: ['Built digital infrastructure for 12+ government departments', 'Scaled team to 75+ software engineers', 'Featured in Northeast Startup Pioneer 30-under-30'],
    pastCompanies: ['Thoughtworks', 'TCS Innovation Labs']
  },
  {
    id: 'alumni-04',
    name: 'Anirban Bhattacharya',
    batch: 'Batch of 2019',
    program: 'B.Tech CSE',
    currentRole: 'Software Development Engineer II (Backend)',
    company: 'Amazon AWS',
    category: 'Big Tech & Enterprises',
    location: 'Seattle, WA / Hyderabad',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'The coding competitions and algorithmic problem-solving culture at Mizoram University directly prepared me to crack tier-1 product rounds.',
    achievements: ['Architected high-scale payment ingestion processing $50M/day', '3-time ICPC regional finalist during university'],
    pastCompanies: ['Swiggy', 'Cognizant GenC Next']
  },
  {
    id: 'alumni-05',
    name: 'Dr. C. Vanlalruati',
    batch: 'Batch of 2015',
    program: 'M.Tech CSE & Ph.D',
    currentRole: 'Postdoctoral Research Scientist',
    company: 'Carnegie Mellon University (CMU)',
    category: 'Research & Academia',
    location: 'Pittsburgh, PA, USA',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'MZU is a hidden powerhouse of academic mentorship. The rigorous mathematical grounding enabled me to publish at ACM SIGCOMM and IEEE Transactions.',
    achievements: ['IEEE Young Scientist Fellow', 'Recipient of Full US Fulbright Scholarship', '15+ International Journal Publications'],
    pastCompanies: ['IIT Guwahati', 'MZU Assistant Researcher']
  },
  {
    id: 'alumni-06',
    name: 'Ketan Deshmukh',
    batch: 'Batch of 2020',
    program: 'B.Tech CSE',
    currentRole: 'Senior Cloud DevOps Architect',
    company: 'Oracle Cloud Infrastructure',
    category: 'Fast Growing Startups',
    location: 'Bangalore, India',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'Hands-on server management in MZU High Performance Computing lab made Kubernetes and cloud infrastructure second nature.',
    achievements: ['Certified Kubernetes Administrator (CKA)', 'Speaker at KubeCon India 2024'],
    pastCompanies: ['Razorpay', 'Infosys DSE']
  },
  {
    id: 'alumni-07',
    name: 'Rebecca Lalawmpuii',
    batch: 'Batch of 2021',
    program: 'B.Tech CSE',
    currentRole: 'Senior Frontend Engineer',
    company: 'Atlassian',
    category: 'Big Tech & Enterprises',
    location: 'Bangalore, India',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'The design sensibilities, web performance focus, and collaborative hackathons at MZU gave me the exact foundation required for world-class design systems.',
    achievements: ['Core maintainer of Jira design system components', 'Speaker at React India Conference', 'Mentored 20+ women in engineering'],
    pastCompanies: ['Zoho Corporation', 'Freshworks']
  },
  {
    id: 'alumni-08',
    name: 'T. Lalrosanga',
    batch: 'Batch of 2017',
    program: 'B.Tech CSE',
    currentRole: 'Scientist / Engineer &apos;SE&apos;',
    company: 'ISRO (Indian Space Research Organisation)',
    category: 'Research & Academia',
    location: 'ISRO Satellite Center, Bengaluru',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'From lab firmware programming to spacecraft telemetry processing, the rigorous systems education at MZU provided rock-solid engineering depth.',
    achievements: ['Contributed to Chandrayaan-3 and Aditya-L1 real-time telemetry pipelines', 'ISRO Team Excellence Awardee'],
    pastCompanies: ['C-DAC High Performance Computing Group']
  },
  {
    id: 'alumni-09',
    name: 'Vikramjit Singha',
    batch: 'Batch of 2019',
    program: 'B.Tech CSE',
    currentRole: 'Staff Infrastructure Architect',
    company: 'Swiggy',
    category: 'Fast Growing Startups',
    location: 'Bengaluru, India',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'Building distributed systems that handle 100,000 requests/sec started right in MZU CSE with Dr. Lalhmingliana’s distributed systems curriculum.',
    achievements: ['Engineered Swiggy Instamart dynamic dispatch routing engine', 'Architected multi-region Redis cluster failover'],
    pastCompanies: ['Flipkart', 'TCS Digital']
  },
  {
    id: 'alumni-10',
    name: 'Dr. Lalremruata Fanai',
    batch: 'Batch of 2014',
    program: 'B.Tech CSE',
    currentRole: 'Assistant Professor of Computer Science',
    company: 'Indian Institute of Technology (IIT) Guwahati',
    category: 'Research & Academia',
    location: 'Guwahati, Assam',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'MZU was where my curiosity for theoretical computer science and complexity theory was first sparked and nurtured by outstanding teachers.',
    achievements: ['Ph.D. from IISc Bangalore', 'Recipient of DST-SERB Early Career Research Award', '20+ top conference publications (STOC, FOCS)'],
    pastCompanies: ['IISc Bangalore', 'NUS Singapore Visiting Fellow']
  },
  {
    id: 'alumni-11',
    name: 'Zodinpuii Khiangte',
    batch: 'Batch of 2020',
    program: 'B.Tech CSE',
    currentRole: 'Security Operations & Threat Lead',
    company: 'Cisco Systems',
    category: 'Big Tech & Enterprises',
    location: 'Bangalore / San Jose',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'Our cyber forensics and network security lab gave me real-world penetration testing experience that directly translated to enterprise cyber defense.',
    achievements: ['Discovered 2 zero-day vulnerabilities in enterprise SDN switches', 'Certified Information Systems Security Professional (CISSP)'],
    pastCompanies: ['Wipro Turbo', 'Palo Alto Networks Intern']
  },
  {
    id: 'alumni-12',
    name: 'Immanuel Lalthazuala',
    batch: 'Batch of 2018',
    program: 'B.Tech CSE',
    currentRole: 'Co-Founder & Chief Product Officer',
    company: 'HillByte HealthTech',
    category: 'Founders & Leaders',
    location: 'Aizawl & New Delhi',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    linkedinUrl: 'https://linkedin.com',
    quote: 'We raised a $1.5M Seed round building telemedicine diagnostic software for remote clinics because our founding engineering team came straight out of MZU CSE.',
    achievements: ['Raised $1.5M venture funding from top Tier-1 VC funds', 'Servicing 250+ rural health centers across 6 states in Northeast India'],
    pastCompanies: ['Thoughtworks', 'Tech Mahindra']
  }
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'ach-01',
    title: 'National Winner - Smart India Hackathon (SIH 2024)',
    category: 'Hackathons & Contests',
    year: '2024',
    awardedBy: 'Ministry of Education & AICTE, Govt. of India',
    description: 'Team "ByteMizo" bagged the First Prize with a cash prize of ₹1,00,000 in the Ministry of Power category for their decentralized smart grid load balancing solution.',
    badgeText: 'National 1st Prize',
    teamOrAuthor: 'Team ByteMizo (6 CSE Students)',
    highlightStat: '₹1,00,000 Award',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'ach-02',
    title: 'Major R&D Grant (₹1.85 Cr) by Ministry of Electronics & IT (MeitY)',
    category: 'Research & Publications',
    year: '2024',
    awardedBy: 'MeitY, Government of India',
    description: 'Sanctioned multi-year research project on "AI-assisted Edge Computing for Hill Disaster Early Warning Systems" with high-end GPU clusters deployed on campus.',
    badgeText: '₹1.85 Crore Grant',
    teamOrAuthor: 'Dr. Lalthlamuana & Dr. Lalhmingliana (PIs)',
    highlightStat: 'Funded Research'
  },
  {
    id: 'ach-03',
    title: 'ACM ICPC Asia Regional Finalists (3 Consecutive Years)',
    category: 'Hackathons & Contests',
    year: '2022 - 2024',
    awardedBy: 'International Collegiate Programming Contest (ICPC)',
    description: 'Department student teams ranked among top 40 nationwide in ICPC Asia-Kanpur and Asia-Amritapuri regionals, outperforming multiple premier institutes.',
    badgeText: 'Asia Regionalists',
    teamOrAuthor: 'MZU Competitive Programming Cell',
    highlightStat: 'Top 5% in India'
  },
  {
    id: 'ach-04',
    title: 'Patent Granted: Edge-IoT Sensor Fault Tolerance Method (Patent #412093)',
    category: 'Patents & IP',
    year: '2023',
    awardedBy: 'Indian Patent Office, Govt. of India',
    description: 'Official Indian Patent granted for a lightweight, energy-efficient data compression and automatic failover algorithm for remote mountain telemetry.',
    badgeText: 'Patent Granted',
    teamOrAuthor: 'Faculty & Student Innovators',
    highlightStat: 'Commercial IP'
  },
  {
    id: 'ach-05',
    title: 'IEEE Best Paper Award at International Conf. on Computing & Systems',
    category: 'Research & Publications',
    year: '2024',
    awardedBy: 'IEEE Computer Society',
    description: 'Awarded to faculty and PG students for breakthrough research in low-latency privacy-preserving federated learning across heterogeneous edge nodes.',
    badgeText: 'IEEE Best Paper',
    teamOrAuthor: 'Dept. Research Group',
    highlightStat: 'Top Cited'
  },
  {
    id: 'ach-06',
    title: 'NAAC "A" Grade Re-Accreditation & NIRF Top 100 Central Universities',
    category: 'Department Milestones',
    year: '2023',
    awardedBy: 'National Assessment and Accreditation Council',
    description: 'Department evaluated with stellar ratings for modern laboratory infrastructure, faculty research output, and high placement progression.',
    badgeText: 'NAAC Grade "A"',
    teamOrAuthor: 'Mizoram University',
    highlightStat: 'Central University'
  },
  {
    id: 'ach-07',
    title: '4 Undergraduates Selected for Google Summer of Code (GSoC)',
    category: 'Hackathons & Contests',
    year: '2024',
    awardedBy: 'Google Open Source Programs Office',
    description: 'Students Lalremruata, Zonunsanga, Sneha Roy, and Abhishek Kumar selected for prestigious open source fellowships working on Linux Foundation, PyTorch, and Apache projects.',
    badgeText: 'GSoC Scholars',
    teamOrAuthor: '4 MZU CSE Undergraduates',
    highlightStat: '$12,000 Stipends'
  },
  {
    id: 'ach-08',
    title: 'Patent Granted: Zero-Knowledge Multi-Party Verifiable Credential Protocol (Patent #458921)',
    category: 'Patents & IP',
    year: '2024',
    awardedBy: 'Indian Patent Office, Govt. of India',
    description: 'Novel cryptographic protocol for decentralized university credential issuance and privacy-preserving verification without third-party escrow.',
    badgeText: 'Patent Granted',
    teamOrAuthor: 'Dr. Amitav Baruah & Dept. Researchers',
    highlightStat: 'Blockchain IP'
  },
  {
    id: 'ach-09',
    title: 'DST Northeast Bio-Intelligence Technology Grant (₹2.2 Cr)',
    category: 'Research & Publications',
    year: '2024-2025',
    awardedBy: 'Department of Science and Technology (DST), Govt. of India',
    description: 'Major sanctioned center of excellence for training deep multimodal models on Himalayan and Northeast biodiversity acoustic and imaging corpora.',
    badgeText: '₹2.20 Crore Grant',
    teamOrAuthor: 'Dr. C. Lalengmawia & Dr. Lalthlamuana',
    highlightStat: 'DST CoE'
  },
  {
    id: 'ach-10',
    title: '2nd Place - National Cyber Shield Security Hackathon',
    category: 'Hackathons & Contests',
    year: '2024',
    awardedBy: 'National Cyber Security Coordinator & Ministry of Home Affairs',
    description: 'Department ethical hacking student team demonstrated zero-day mitigation protocols and kernel-level rootkit detection within 24 hours under live adversary simulation.',
    badgeText: 'National 2nd Place',
    teamOrAuthor: 'MZU CyberSec Wing (Team NullMizo)',
    highlightStat: '₹50,000 Prize'
  }
];

export const FACULTY_MEMBERS: FacultyItem[] = [
  {
    id: 'fac-01',
    name: 'Dr. Lalhmingliana',
    designation: 'Head of Department & Associate Professor',
    qualification: 'Ph.D. in Computer Science & Engineering',
    experienceYears: 18,
    researchInterests: ['Distributed Systems', 'Cloud Computing', 'Computer Networks', 'Wireless Sensor Networks'],
    email: 'hod.cse@mzu.edu.in',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    publicationsCount: 38,
    patentsCount: 2,
    bio: 'Leading the department with 18+ years of academic and industrial research expertise. Has guided 6 Ph.D. scholars and spearheaded numerous MeitY-funded research projects.'
  },
  {
    id: 'fac-02',
    name: 'Dr. Lalthlamuana',
    designation: 'Associate Professor & AI Lab Director',
    qualification: 'Ph.D. (IIT Guwahati), M.Tech (CSE)',
    experienceYears: 15,
    researchInterests: ['Natural Language Processing', 'Machine Learning', 'Speech Processing', 'Regional AI Systems'],
    email: 'lalthlamuana@mzu.edu.in',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    publicationsCount: 45,
    patentsCount: 3,
    bio: 'Renowned expert in low-resource computational linguistics and deep learning. Principal Investigator for the Mizo NLP and Northeast Speech Translation Initiatives.'
  },
  {
    id: 'fac-03',
    name: 'Dr. Amitav Baruah',
    designation: 'Assistant Professor (Senior Scale)',
    qualification: 'Ph.D. (NIT Silchar), B.Tech (CSE)',
    experienceYears: 11,
    researchInterests: ['High Performance Computing', 'Cyber Security', 'Cryptography', 'Blockchain'],
    email: 'amitav.cse@mzu.edu.in',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    publicationsCount: 29,
    patentsCount: 1,
    bio: 'Specialist in parallel computer architectures, kernel programming, and zero-knowledge cryptography. Mentors the departmental hackathon teams and cybersecurity club.'
  },
  {
    id: 'fac-04',
    name: 'Dr. C. Lalengmawia',
    designation: 'Assistant Professor',
    qualification: 'Ph.D. (Central University), M.Tech',
    experienceYears: 9,
    researchInterests: ['Computer Vision', 'IoT & Edge AI', 'Embedded Systems', 'Digital Image Processing'],
    email: 'lalengmawia@mzu.edu.in',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    publicationsCount: 22,
    patentsCount: 1,
    bio: 'Dedicated educator specializing in real-time embedded systems, drones, and deep learning for environmental surveillance and agricultural automation.'
  }
];

export const RESEARCH_LABS: ResearchLab[] = [
  {
    id: 'lab-01',
    name: 'NVIDIA AI & High Performance Computing Center',
    code: 'HPC-LAB-01',
    leadFaculty: 'Dr. Lalthlamuana',
    focusAreas: ['Deep Learning', 'LLM Fine-tuning', 'Distributed Training', 'Computer Vision'],
    equipment: ['NVIDIA A100 (80GB) Tensor Core GPUs', 'Dual AMD EPYC 64-Core Server Nodes', 'High-Speed InfiniBand Interconnect', '100 TB NVMe SAN Storage'],
    activeProjectsCount: 8,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
    description: 'Equipped to train multi-billion parameter foundation models and run massive molecular dynamics and climatic simulations.'
  },
  {
    id: 'lab-02',
    name: 'IoT, Robotics & Cyber-Physical Systems Facility',
    code: 'CPS-LAB-02',
    leadFaculty: 'Dr. C. Lalengmawia',
    focusAreas: ['Autonomous Drones', 'LoRaWAN Edge Grids', 'Smart Environmental Sensing', 'Industrial Automation'],
    equipment: ['PX4 Quadcopter Testbeds', 'LoRaWAN 868MHz Gateway & Edge Nodes', 'Oscilloscopes & Logic Analyzers', '3D Rapid Prototyping Stations'],
    activeProjectsCount: 6,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    description: 'State-of-the-art playground where students build autonomous vehicles, terrain sensors, and edge-connected medical devices.'
  },
  {
    id: 'lab-03',
    name: 'Advanced Software Engineering & Cloud Sandbox',
    code: 'SWE-LAB-03',
    leadFaculty: 'Dr. Lalhmingliana',
    focusAreas: ['Cloud Native Microservices', 'DevSecOps', 'Distributed Databases', 'Modern Full-Stack Architectures'],
    equipment: ['120 Workstations with 32GB RAM', 'Dedicated Kubernetes Sandbox Cluster', 'Gigabit Fiber Backbone', 'Dual-Boot Linux / Dev Containers'],
    activeProjectsCount: 14,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    description: 'The primary workspace for B.Tech project teams to build, test, benchmark, and deploy enterprise-grade web and distributed software.'
  },
  {
    id: 'lab-04',
    name: 'Cyber Security & Blockchain Research Center',
    code: 'SEC-LAB-04',
    leadFaculty: 'Dr. Amitav Baruah',
    focusAreas: ['Zero Knowledge Proofs', 'Smart Contract Auditing', 'Network Threat Detection', 'Digital Forensics'],
    equipment: ['Isolated Air-Gapped Network Lab', 'Malware Analysis Sandboxes', 'Hardware Security Modules (HSM)', 'FPGA Cryptographic Accelerators'],
    activeProjectsCount: 5,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
    description: 'Dedicated to investigating next-generation cryptographic primitives, smart contract safety, and critical infrastructure defense.'
  }
];

export const GALLERY_COLLECTION: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Mizoram University Tanhril Campus Aerial View',
    category: 'Campus & Infrastructure',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000&auto=format&fit=crop&q=80',
    caption: 'Lush green academic campus situated amidst the serene hills of Aizawl, providing an inspiring atmosphere for deep learning.',
    date: 'Spring 2024',
    featured: true
  },
  {
    id: 'gal-02',
    title: 'Annual Department Hackathon "INNOVEX 2024"',
    category: 'Hackathons & Events',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000&auto=format&fit=crop&q=80',
    caption: '36-hour non-stop hackathon with over 40 teams solving real-world challenges in AI, IoT, and Cloud Computing.',
    date: 'November 2024',
    featured: true
  },
  {
    id: 'gal-03',
    title: 'High Performance GPU Lab in Session',
    category: 'Labs & Innovation',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&auto=format&fit=crop&q=80',
    caption: 'Students training deep neural models and benchmarking distributed cloud pipelines on modern Linux workstations.',
    date: 'October 2024',
    featured: true
  },
  {
    id: 'gal-04',
    title: 'MZU Convocation Ceremony & Gold Medalists',
    category: 'Convocation & Milestones',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000&auto=format&fit=crop&q=80',
    caption: 'Graduating engineers receiving their degrees from distinguished dignitaries and university leadership.',
    date: 'July 2024',
    featured: false
  },
  {
    id: 'gal-05',
    title: 'Autonomous Robotics & Drone Testing Field Trial',
    category: 'Labs & Innovation',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1000&auto=format&fit=crop&q=80',
    caption: 'Field telemetry tests of the SkyMedic delivery drone across the valleys surrounding Tanhril hill.',
    date: 'September 2024',
    featured: false
  },
  {
    id: 'gal-06',
    title: 'Coding Club Workshop on Rust & Modern Systems',
    category: 'Student Life',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=80',
    caption: 'Peer-to-peer technical bootcamps led by senior students for 1st and 2nd year undergraduates.',
    date: 'August 2024',
    featured: false
  },
  {
    id: 'gal-07',
    title: 'Industry HR Interactive Placement & Mock Interview Meet',
    category: 'Student Life',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80',
    caption: 'Corporate recruiters conducting resume review sessions and pre-placement technical talks.',
    date: 'January 2025',
    featured: true
  },
  {
    id: 'gal-08',
    title: 'Central University Cultural Night & Festivities',
    category: 'Student Life',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000&auto=format&fit=crop&q=80',
    caption: 'Vibrant cultural traditions, music, and student camaraderie at the university amphitheater.',
    date: 'December 2024',
    featured: false
  }
];

export const BATCH_TALENT_PROFILES = [
  {
    domain: 'Full Stack & Cloud Native Engineering',
    count: '34 Engineers',
    icon: 'Layers',
    skills: ['React/Next.js', 'Node.js/Go', 'PostgreSQL', 'Docker & Kubernetes', 'AWS / GCP', 'Microservices', 'GraphQL', 'Redis'],
    description: 'Skilled in building highly available enterprise web systems, REST/gRPC backends, and clean responsive frontends.'
  },
  {
    domain: 'AI, Machine Learning & Data Science',
    count: '28 Engineers',
    icon: 'Brain',
    skills: ['PyTorch', 'TensorFlow', 'LLMs & RAG', 'Hugging Face', 'Computer Vision', 'FastAPI', 'Pandas & NumPy', 'MLOps'],
    description: 'Trained in deep learning, speech recognition, NLP pipelines, data modeling, and deploying AI models to production.'
  },
  {
    domain: 'Systems, DevOps & Cyber Security',
    count: '18 Engineers',
    icon: 'Shield',
    skills: ['Rust & C++', 'Linux Kernel / eBPF', 'Terraform & CI/CD', 'Network Security', 'Penetration Testing', 'Smart Contracts'],
    description: 'Deep understanding of operating systems, distributed protocols, low-latency performance tuning, and infrastructure automation.'
  },
  {
    domain: 'IoT, Robotics & Embedded Firmware',
    count: '14 Engineers',
    icon: 'Cpu',
    skills: ['Embedded C', 'ESP32 & ARM Cortex', 'LoRaWAN & MQTT', 'ROS2', 'Hardware Debugging', 'Edge Impulse'],
    description: 'Experienced in sensor networks, edge AI compute, circuit prototyping, and robotics kinematics for field deployments.'
  }
];

export const PLACEMENT_SALARY_DISTRIBUTION = [
  { bracket: '> ₹20 LPA (Super-Dream Tier)', percentage: 18, count: '15 Offers', color: '#0A2647', note: 'Amazon, Microsoft, Oracle, Atlassian' },
  { bracket: '₹12 - ₹20 LPA (Dream Tier)', percentage: 32, count: '27 Offers', color: '#1E40AF', note: 'Product Startups, FinTech, Cisco, IBM' },
  { bracket: '₹8 - ₹12 LPA (High Core / IT)', percentage: 34, count: '29 Offers', color: '#3B82F6', note: 'TCS Digital/Prime, Infosys DSE, Cognizant' },
  { bracket: '₹5 - ₹8 LPA (Standard Core)', percentage: 16, count: '13 Offers', color: '#60A5FA', note: 'Regional Tech, Telecom, PSUs' },
];

export const PLACEMENT_SECTOR_BREAKDOWN = [
  { sector: 'Cloud, Big Tech & SaaS', share: 36, recruiters: ['Google', 'Microsoft', 'Amazon', 'Oracle', 'Atlassian'] },
  { sector: 'FinTech & Digital Banking', share: 24, recruiters: ['Paytm', 'PhonePe', 'HDFC Tech', 'Razorpay'] },
  { sector: 'Global IT & Consulting', share: 22, recruiters: ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra', 'Cognizant'] },
  { sector: 'AI & Data Analytics', share: 10, recruiters: ['Fractal Analytics', 'Mu Sigma', 'AI Startups'] },
  { sector: 'Telecom & Embedded IoT', share: 8, recruiters: ['Cisco', 'Jio Platforms', 'Airtel Digital'] },
];

export const PLACEMENT_BOOTCAMP_MODULES = [
  {
    step: 'Phase 01',
    title: 'Data Structures & Algorithmic Rigor',
    duration: '120 Hours',
    coverage: 'Advanced trees, graphs, dynamic programming, and complexity reduction on LeetCode/Codeforces.',
    milestone: 'Target 300+ Solved Problems'
  },
  {
    step: 'Phase 02',
    title: 'Full-Stack & System Design Clinics',
    duration: '80 Hours',
    coverage: 'Distributed database sharding, caching, microservices, Dockerization, and AWS architecture design.',
    milestone: 'Production Capstone Deploy'
  },
  {
    step: 'Phase 03',
    title: 'Mock Interview Circuit with Global Alumni',
    duration: '6 Weeks',
    coverage: '1-on-1 live coding and behavioral mock rounds conducted by alumni working at Google, Amazon, and Microsoft.',
    milestone: 'Verified Dossier Endorsement'
  },
  {
    step: 'Phase 04',
    title: 'Communication & Leadership Bootcamps',
    duration: '40 Hours',
    coverage: 'Corporate etiquette, group discussions, executive presence, case study presentations, and negotiation skills.',
    milestone: 'HR Clearance Readiness'
  }
];

export const PLACEMENT_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'C. Lalhruaitluanga',
    batch: 'Class of 2024',
    company: 'Microsoft',
    role: 'Software Engineer',
    package: '₹32.4 LPA',
    quote: 'The deep systems programming fundamentals and mock interview bootcamps conducted by MZU CSE faculty gave me the exact technical edge required during Microsoft multiple interview rounds.',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'test-2',
    name: 'Ananya Chakraborty',
    batch: 'Class of 2024',
    company: 'Amazon AWS',
    role: 'Cloud Developer Engineer',
    package: '₹28.5 LPA',
    quote: 'Working on real-world cloud architectures in the High Performance Computing Lab prepared me to handle AWS distributed scale challenges seamlessly from day one.',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'test-3',
    name: 'M. Zothansanga',
    batch: 'Class of 2024',
    company: 'Oracle Cloud',
    role: 'Associate Consultant',
    package: '₹18.0 LPA',
    quote: 'The T&P Cell guided us through structured aptitude tests, resume reviews, and direct recruitment drives. Mizoram University opened doors to top-tier international product companies.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
  }
];

export const DRIVE_TIMELINE_STEPS = [
  {
    day: 'Day 0',
    title: 'Job Notification & Student Shortlisting',
    detail: 'Recruiter submits Job Description, eligible GPA criteria, CTC split, and desired batch profile via our portal.'
  },
  {
    day: 'Day 1-2',
    title: 'Pre-Placement Talk & Proctored Assessment',
    detail: 'Interactive company presentation followed by automated online coding and cognitive tests on HackerRank / Mettl.'
  },
  {
    day: 'Day 3',
    title: 'Technical & System Design Rounds',
    detail: 'Virtual video breakout rooms or on-campus conference halls with dedicated high-speed optical fiber and power backup.'
  },
  {
    day: 'Day 4',
    title: 'HR Final Round & Offer Extension',
    detail: 'Final behavioral interviews and same-day formal offer extension with transparent Letter of Intent (LOI) signing.'
  }
];

export const DEPARTMENT_BUZZ_POSTS: DepartmentBuzzPost[] = [
  {
    id: 'buzz-01',
    platform: 'linkedin',
    authorName: 'Dept. of Computer Engineering, MZU',
    authorHandle: '@mzu-cse-official',
    authorAvatar: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Official Department Page • Central University',
    verified: true,
    timeAgo: '2h ago',
    date: 'February 2025',
    content: '🏆 Proud Moment! Team "ByteMizo" from MZU CSE has emerged as the National Winners at Smart India Hackathon (SIH 2024) under the Ministry of Power category! Huge congratulations to the 6 student builders who created a decentralized smart-grid telemetry solution for hill terrains. ₹1,00,000 cash award + Ministry incubation grant secured!',
    hashtags: ['#SIH2024', '#MizoramUniversity', '#NationalWinners', '#TechInnovation', '#SmartGrid'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    badge: 'National 1st Prize',
    stats: {
      likes: 428,
      comments: 64,
      shares: 92,
    },
    targetSection: 'achievements',
  },
  {
    id: 'buzz-02',
    platform: 'x',
    authorName: 'MZU AI Research & HPC Lab',
    authorHandle: '@mzu_ai_lab',
    authorAvatar: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Edge AI & High Performance Computing Group',
    verified: true,
    timeAgo: '6h ago',
    date: 'February 2025',
    content: '🚨 Major Milestone: Our research proposal on "AI-Assisted Edge Telemetry for Mountain Landslide Prediction" has been officially sanctioned ₹1.85 Crore by MeitY, Govt of India! Next-gen NVIDIA DGX A100 nodes are now online on campus for student capstone trials. 🚀⚡',
    hashtags: ['#MeitY', '#GovtOfIndia', '#EdgeAI', '#NVIDIA', '#DisasterManagement'],
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80',
    badge: '₹1.85 Cr Sanctioned',
    stats: {
      likes: 312,
      comments: 38,
      shares: 145,
    },
    targetSection: 'academics',
  },
  {
    id: 'buzz-03',
    platform: 'instagram',
    authorName: 'mzu_cse_life',
    authorHandle: '@mzu_cse_life',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Student Council & Campus Life',
    verified: false,
    timeAgo: '1d ago',
    date: 'January 2025',
    content: 'Golden hour field tests with the SkyMedic autonomous medical delivery drone over the Tanhril hills! 🚁✨ Our IoT & Robotics club members pushed the autonomous flight range to 24km today. Hill terrain engineering in action! ⛰️💻',
    hashtags: ['#TanhrilCampus', '#DroneTech', '#SkyMedic', '#CampusLife', '#EngineersOfMZU'],
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80',
    badge: 'Campus Life & Field Test',
    stats: {
      likes: 684,
      comments: 52,
      shares: 89,
    },
    targetSection: 'gallery',
  },
  {
    id: 'buzz-04',
    platform: 'linkedin',
    authorName: 'MZU Training & Placement Cell',
    authorHandle: '@mzu-tnp-division',
    authorAvatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Corporate Relations & Career Center',
    verified: true,
    timeAgo: '2d ago',
    date: 'January 2025',
    content: '✨ Placement Season 2024-25 Milestone! We are thrilled to celebrate 850+ total student offers across Tier-1 tech giants with our highest domestic CTC reaching ₹32.4 LPA. Thank you to Microsoft, Amazon, Thoughtworks, TCS Prime, and Zoho for believing in our engineering talent!',
    hashtags: ['#Placements2025', '#CampusHiring', '#MZUPlacements', '#SoftwareEngineering', '#RecruitmentDrive'],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    badge: '95.8% Batch Placed',
    stats: {
      likes: 540,
      comments: 79,
      shares: 110,
    },
    targetSection: 'placements',
  },
  {
    id: 'buzz-05',
    platform: 'x',
    authorName: 'MZU Competitive Programming Cell',
    authorHandle: '@mzu_cp_club',
    authorAvatar: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Algorithms & ICPC Division',
    verified: false,
    timeAgo: '3d ago',
    date: 'January 2025',
    content: '🔥 3 Consecutive Years! 2 teams from Mizoram University CSE have advanced to the ACM ICPC Asia-Kanpur and Asia-Amritapuri Regionals, placing among the top 40 college teams nationally. Relentless DSA grind paying dividends! 💻🧠',
    hashtags: ['#ICPC', '#CompetitiveProgramming', '#Algorithms', '#LeetCode', '#MZU'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    badge: 'ACM ICPC Regionalists',
    stats: {
      likes: 275,
      comments: 29,
      shares: 74,
    },
    targetSection: 'achievements',
  },
  {
    id: 'buzz-06',
    platform: 'instagram',
    authorName: 'mzu_cse_life',
    authorHandle: '@mzu_cse_life',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    authorRole: 'Student Council & Campus Life',
    verified: false,
    timeAgo: '4d ago',
    date: 'January 2025',
    content: 'Convocation celebrations! 🎓✨ Hats in the air for the Class of 2024! From late-night debugging in the HPC lab to bagging dream job offers across the globe, we couldn’t be prouder of our new alumni. Keep engineering the future! 🌟🏔️',
    hashtags: ['#MZUConvocation', '#ClassOf2024', '#AlumniPride', '#Engineers', '#TanhrilMoments'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    badge: 'Convocation Milestones',
    stats: {
      likes: 819,
      comments: 94,
      shares: 153,
    },
    targetSection: 'alumni',
  },
];

